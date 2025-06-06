import data from '@/content/index.yml'
export const state = () => ({
    data,
    title: "Tic Tac Home",
    responseHeaderData: data.responses,
    view: 'intro',
    activeSquare: '',
    gameLive: true,
    showStatus: false,
    firstPlay: true,
    howto: false,
    gameMode: 'single',
    multiplayer: false,
    update:'',
    modal: false,
    response: false,
    animate: '',
    round: 0,
    isRoundEnd: false,
    roundResults: ['', '', ''],
    question: 1,
    questionBank: {},
    isAttack: false,
    attackQuestions: [],
    attackQuestionIndex: -1,
    leftovers: [],
    correct: [],
    gamepiece: "X",
    incorrect: [],
    end: false,
    win: false,
    result: '',
    freeze: false,
    winPatterns: [
        ['A1', 'A2', 'A3'], // Top row
        ['B1', 'B2', 'B3'], // Middle row
        ['C1', 'C2', 'C3'], // Bottom row
        ['A1', 'B1', 'C1'], // Left column
        ['A2', 'B2', 'C2'], // Middle column
        ['A3', 'B3', 'C3'], // Right column
        ['A1', 'B2', 'C3'], // Diagonal
        ['A3', 'B2', 'C1']  // Diagonal
    ],
    squares: {
        A1: null,
        A2: null,
        A3: null,
        B1: null,
        B2: null,
        B3: null,
        C1: null,
        C2: null,
        C3: null
    },
    gaData: {
        event: 'QuestionAnswered',
        category: '',
        question: '',
        choice: '',
        value: 0,
    },
    gaStart: {
        event: "GameStart",
        gameId: "Tic Tac Home"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "Tic Tac Home",
        numCorrect: "",
        winLose: 0
    },
    entry: {
        event_id: '',
        display_name: '',
        email: '',
        score: 0,
        time: '',
        timeraw: ''
    },
    formTest: {
        event_id: 'mobile_mover_event',
        display_name: '',
        email: '',
        score: '',
        time: '',
        timeraw: ''
    },
    // axiosLink: 'http://api.monkeys.test',
    axiosLink: 'https://game-api.xcentercentral.com'
    // axiosLink: 'https://games.renegadecommunications.com/game-api/public',
})

export const getters = {
    questionData: state => state.questionBank[state.round][state.question - 1],
    attackQuestion: state => state.attackQuestions[state.attackQuestionIndex],
    category: state => state.data.categories[state.round],
    introData: state => state.data.intro,
    outroData: state => state.data.results[state.result],
    turnData: state => state.data.turns,
    attackData: state => state.data.attack,
    roundData: state => state.data.roundResults[state.round],
    responseHeaderData: state => state.data.responses
}

export const mutations = {
    handleView(state) {
        window.scrollTo(0, 1)
        switch (state.view) {
            case 'intro':
                
                state.howto ?
                    (state.view = 'game', this.commit('GA_STARTENDDATAPUSH', 'start')) :
                    (state.howto = true,
                        setTimeout(() => { this.dispatch('audio/handleAudio', { mode: 'play', audioId: 'music' }) }, 20)
                    )
                break
            case 'game':
                // After player's move, check for win
                this.commit('checkWin')
                if (!state.isRoundEnd && state.gameMode === 'single') {
                    // In single player mode, make computer move after a delay
                    setTimeout(() => {
                        this.commit('computerMove')
                    }, 1500)
                }
                break
        }
    },
    setMulti(state, val) {
      state.multiplayer = true  
    },

    setFreeze(state, val) {
        state.freeze = val
    },
    handleFreeze(state, { val, time }) {
        state.freeze = val
        setTimeout(() => this.commit('setFreeze', !val), time)
    },
    handleAnimate(state, val) {
        state.animate = val
    },
    toggleModal(state, val) {
        state.modal = !state.modal
    },
    setShowStatus(state, val) {
        state.showStatus = val
    },
    toggleStatus(state, {val, time}) {
        state.showStatus = val
        setTimeout(() => {
            this.commit('handleAnimate', 'hideStatus')
        }, time);
    },
    setQuestions(state) {
        state.questionBank[0] = state.data.questions.regular.map(i => i).sort(() => Math.random() - 0.5).filter(i => i.category === 'Xfinity Smart Home')
        state.questionBank[1] = state.data.questions.regular.map(i => i).sort(() => Math.random() - 0.5).filter(i => i.category === 'Xfinity Home Security')
        state.questionBank[2] = []
        state.attackQuestions = state.data.questions.hard.sort(() => Math.random() - 0.5)
    },
    setAttackQuestion(state) {
        state.attackQuestionIndex < state.attackQuestions.length ? state.attackQuestionIndex++ : state.attackQuestionIndex = 0
    },
    updateQuestions(state) {
        state.leftovers = [...state.leftovers, ...state.questionBank[state.round].slice(state.question)]
        if (state.round == 1) {
            state.leftovers.sort(() => Math.random() - 0.5)
            state.questionBank[2] = [...state.questionBank[2], state.leftovers].flat()
        }
    },

    resetQuestion(state) {
        state.question++
        state.response = false
        state.isAttack = false
    },
    
    handleResponse(state, val) {
        window.scrollTo(0, 1)
        state.response = val
    },

    handleSelection(state, payload) {
        // Only allow selection if the square is empty or (in single player) if it's an O square that can be attacked
        if (state.squares[payload.id] === null || (state.gameMode === 'single' && state.squares[payload.id] === 'O')) {
            state.activeSquare = payload.id
            state.isAttack = state.squares[payload.id] === 'O'
            
            if (state.isAttack) {
                this.commit('setAttackQuestion')
                this.commit('toggleStatus', { val: true, time: 4000 })
                setTimeout(() => {
                    this.commit('toggleModal')
                }, 4500)
            } else {
                this.commit('toggleModal')
            }
        }
    },

    togglePlayer(state) { 
        state.gamepiece = state.gamepiece === 'X' ? 'O' : 'X'
    },

    handleTurnChange(state) {
        this.commit('handleAnimate', 'turnChange')
    },

    handleAnswer(state, { val, choice }) {
        if (val) {
            // correct answer
            state.correct = [...state.correct, state.question]
            state.gaData.value = +val
        } else {
            // incorrect answer
            state.incorrect = [...state.incorrect, state.question]
            state.gaData.value = 0
        }
        state.gaData.category = state.data.categories[state.category]
        state.gaData.question = state.questionBank[state.round][state.question - 1].text
        state.gaData.choice = choice
        this.commit('GA_DATAPUSH')
    },

    handleSquare(state) {
        // Add visual feedback
        const squareElement = document.querySelector('#' + state.activeSquare);
        if (!squareElement) return;

        const xSquare = squareElement.querySelector('.XSquare');
        const oSquare = squareElement.querySelector('.OSquare');
        const openSquare = squareElement.querySelector('.open');
        
        // Update square based on current player
        if (state.gamepiece === 'X') {
            state.squares[state.activeSquare] = "X"
            xSquare.style.display = 'block'
            oSquare.style.display = 'none'
            openSquare.style.display = 'none'
        } else {
            state.squares[state.activeSquare] = "O"
            xSquare.style.display = 'none'
            oSquare.style.display = 'block'
            openSquare.style.display = 'none'
        }

        // Trigger animation after DOM updates
        setTimeout(() => {
            (state.gamepiece == 'O' && state.gameMode == 'single') ?  this.commit('handleAnimate', 'computerMove') : this.commit('handleAnimate', 'updateSpace')
        }, 0);
    },

    checkWin(state) {
        console.log('Checking win for:', state.gamepiece)
        for (const pattern of state.winPatterns) {
            if (pattern.every(square => state.squares[square] === state.gamepiece)) {
                this.commit('setWinner', state.gamepiece)
                return true;
            }
        }
        
        // Check for draw
        if (Object.values(state.squares).every(square => square !== null)) {
            this.commit('setWinner', 'draw');
            return true;
        }
        
        return false;
    },

    setWinner(state, winner) {
        state.roundResults[state.round] = winner
        state.isRoundEnd = true
        state.isAttack = false
        const activeTally = document.getElementsByClassName('house')[state.round]
        winner == "X" ? activeTally.classList.add('won') : winner == 'O' ? activeTally.classList.add('lost') :  activeTally.classList.add('draw')
        this.commit('toggleStatus', { val: true, time: 30000 })
        this.dispatch('audio/handleAudio', {mode: 'play', audioId: winner == 'X' ? 'round_win' : 'round_lose'})
        setTimeout(() => {
            state.isRoundEnd && this.commit('handleProgress')
        }, 30000);
    },
    

    handleProgress(state) {
        if (state.round < 2){
            this.commit('handleFreeze', { val: true, time: 3000 })
            // Get all squares at once and reset their display
            state.question = 1
            state.round++
            state.correct = []
            this.commit('updateQuestions')
            this.commit('resetBoard')

            state.gamepiece = 'X'
        } else {
            this.commit('handleEnd')
        }
        state.isRoundEnd = false
    },

    resetBoard(state) {
        document.querySelectorAll('.XSquare, .OSquare, .open').forEach(square => {
            square.style.display = square.classList.contains('open') ? 'block' : 'none'
        })
        for (const square in state.squares) { state.squares[square] = null }
    },

    handleEnd(state) {
        // Determine final game result based on round results
        const playerWins = state.roundResults.filter(result => result === 'X').length;
        const computerWins = state.roundResults.filter(result => result === 'O').length;
        
        if (playerWins > 1) {
            state.result = 'win';
        } else if (computerWins === 0) {
            state.result = 'lose';
        } else {
            state.result = 'draw';
        }
        
        this.commit('GA_RESULTSET')
        state.view = 'outro'
    },

    handleRestart(state) {
        state.view = 'intro',
        state.howto = false,
        state.modal = false,
        state.response = false,
        state.animate = 'intro',
        state.round = 0,
        state.question = 1,
        state.questionBank = {},
        state.attackQuestions = []
        state.correct = [],
        state.incorrect = [],
        state.freeze = false,
        this.commit('setQuestions')
        this.commit('resetBoard')
        state.gamepiece = 'X'
        state.activeSquare = ''
        state.gameLive = true
        state.showStatus = false
        state.firstPlay = true
        state.isRoundEnd = false
        state.roundResults = ['', '', '']
        state.attackQuestionIndex = -1
    },
    GA_DATAHANDLE(state, payload) {
        // state.gaData.category = payload.category
        // state.gaData.question = payload.question
        state.gaData.choice = payload.choice
        // window.dataLayer.push(state.gaData)
    },
    GA_DATAPUSH(state) {
        window.dataLayer.push(state.gaData)
    },
    GA_RESULTSET(state) {
        state.gaResult.numCorrect = state.correct.length
        state.correct.length === 15 ? state.gaResult.winLose = 1 : state.gaResult.winLose = 0
        // this.commit('GA_STARTENDDATAPUSH', 'end')
    },
    GA_STARTENDDATAPUSH(state, val) {
        val == 'start' ? window.dataLayer.push(state.gaStart) : window.dataLayer.push(state.gaResult)
        console.log(val === 'end' && state.gaResult)
    },
    setLeaderboard(state, payload) {
        state.leaderboard = payload
    },
    startBoardScroll(state) {
        state.boardScroll = true
    },
    setUser(state, payload) {
        state.entry.display_name = payload.display_name
        state.entry.email = payload.email
        state.showForm = false
    },
    handleForm(state, payload) {
        state.entry.display_name = payload.display_name
        state.entry.email = payload.email
    },
    handleFormResponse(state, val) {
        val === 'success' ?
            state.formResponse = state.data.form.formResponse :
            state.formResponse = 'Something went wrong.<br>Please try again.'
    },
    setActiveSquare(state, square) {
        state.activeSquare = square
    },
    setGameMode(state, mode) {
        state.gameMode = mode
    },
    computerMove(state) {
        state.gamepiece = "O"
        this.commit('findBestMove')
        // Computer immediately takes the square without answering a question
        this.commit('handleSquare')
        this.dispatch('audio/handleAudio', {mode: 'play', audioId:  'o_reveal'})
        state.firstPlay === true && (state.firstPlay = false,
            setTimeout(() => { this.commit('toggleStatus', { val: true, time: 3500 }) }, 1000)
        )
        setTimeout(() => {
            this.commit('checkWin')
            if (!state.isRoundEnd) {
                this.commit('togglePlayer')
                // this.commit('handleTurnChange')
            }
        }, 1000)
    },
    findBestMove(state) {
        // First check if computer can win
        for (const pattern of state.winPatterns) {
            const computerSquares = pattern.filter(square => state.squares[square] === 'O')
            if (computerSquares.length === 2) {
                const winningMove = pattern.find(square => state.squares[square] === null)
                if (winningMove) {
                    state.activeSquare = winningMove
                    return true
                }
            }
        }

        // Then check if player can win and block them
        for (const pattern of state.winPatterns) {
            const playerSquares = pattern.filter(square => state.squares[square] === 'X')
            if (playerSquares.length === 2) {
                const blockingMove = pattern.find(square => state.squares[square] === null)
                if (blockingMove) {
                    state.activeSquare = blockingMove
                    return true
                }
            }
        }

        // If center is available, take it
        if (state.squares['B2'] === null) {
            state.activeSquare = 'B2'
            return true
        }

        // Take any available corner
        const corners = ['A1', 'A3', 'C1', 'C3']
        const availableCorners = corners.filter(corner => state.squares[corner] === null)
        if (availableCorners.length > 0) {
            state.activeSquare = availableCorners[Math.floor(Math.random() * availableCorners.length)]
            return true
        }

        // Take any available edge
        const edges = ['A2', 'B1', 'B3', 'C2']
        const availableEdges = edges.filter(edge => state.squares[edge] === null)
        if (availableEdges.length > 0) {
            state.activeSquare = availableEdges[Math.floor(Math.random() * availableEdges.length)]
            return true
        }

        return null
    },
}
export const actions = {
    getLeaderboard({ commit, state }) {
        this.$axios.get(state.axiosLink + '/event-leaderboard/' + state.entry.event_id)
            .then(res => {
                console.log(res.data)
                commit('setLeaderboard', res.data)
            }).catch(err => console.log(err))
    },
    postScore({ commit, state }, payload) {
        this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
            .then((response) => {
                this.$axios.post(state.axiosLink + '/event-leaderboard/' + state.entry.event_id, payload)
                    .then(res => {
                        commit('handleFormResponse', 'success')
                        commit('setLeaderboard', res.data)
                    }).catch(err => {
                        console.log(err)
                        commit('handleFormResponse', 'fail')
                    })
            })
    },

}
