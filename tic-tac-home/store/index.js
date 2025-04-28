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
        gameId: "Mobile Challenge"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "Mobile Challenge",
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
                    state.howto = true
                break
            case 'game':
                 // After player's move, make computer move if game is not over
                
                setTimeout(() => {
                    this.commit('checkWin')
                    console.log('hasWinner', state.isRoundEnd)
                    !state.isRoundEnd && (this.commit('togglePlayer'), this.commit('computerMove'))
                    this.commit('resetQuestion')
                }, 1000)
                state.end && (this.commit('handleAnimate', 'ender'), setTimeout(() => this.commit('handleEnd'), 2000))
                break
        }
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
        // state.questionBank = state.data.questions.sort(() => 0.5 - Math.random())
        state.questionBank[0] = state.data.questions.regular.map(i => i).sort(() => Math.random() - 0.5).filter(i => i.category === 'Xfinity Smart Home')
        state.questionBank[1] = state.data.questions.regular.map(i => i).sort(() => Math.random() - 0.5).filter(i => i.category === 'Xfinity Home Security')
        state.questionBank[2] = state.data.questions.regular.map(i => i).sort(() => Math.random() - 0.5).filter(i => i.category === 'Home Solutions')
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
        state.activeSquare = payload
        state.isAttack = state.squares[payload.id] == "O" ? true : false
        state.isAttack ? ( this.commit('setAttackQuestion'),
            this.commit('toggleStatus', { val: true, time: 4000 }),
            setTimeout(() => {
                this.commit('toggleModal')
            }, 4500))
            : this.commit('toggleModal')
    },

    togglePlayer(state) { 
        state.gamepiece = state.gamepiece === 'X' ? 'O' : 'X'
        // state.activeSquare = ''
    },

    handleAnswer(state, val) {
        if (val) {
            // correct
            state.correct = [...state.correct, state.question]
            this.commit('handleSquare', true)
            // this.commit('handleAnimate', 'correct')
            state.gaData.value = +val
           
        } else {
            // incorrect
            state.incorrect = [...state.incorrect, state.question]
            state.gaData.value = 0
        }
        state.gaData.category = state.data.categories[state.category]
        state.gaData.question = state.questionBank[state.round][state.question-1].text
        this.commit('GA_DATAPUSH')
    },

    computerMove(state) {
        // Find best move for computer
        const bestMove = this.commit('findBestMove')
        this.commit('handleSquare', false)
        this.commit('checkWin')

        state.firstPlay && (
            state.firstPlay = false,
            this.commit('toggleStatus', { val: true, time: 4000 }),
            this.commit('handleFreeze', { val: true, time: 4000 })
        )
        !state.roundEnd && this.commit('togglePlayer')
    },
    
    findBestMove(state) {
        // First check if computer can win
        for (const pattern of state.winPatterns) {
            const computerSquares = pattern.filter(square => state.squares[square] === 'O')
            if (computerSquares.length === 2) {
                const winningMove = pattern.find(square => state.squares[square] === null)
                if (winningMove) {
                    state.activeSquare = document.querySelector('#'+winningMove)
                    return true
                }
                    
            }
        }

        // Then check if player can win and block them
        for (const pattern of state.winPatterns) {
            const playerSquares = pattern.filter(square => state.squares[square] === 'X')
            if (playerSquares.length === 2) {
                const blockingMove = pattern.find(square => state.squares[square] === null)
                if (blockingMove !== undefined) {
                    state.activeSquare = document.querySelector('#'+blockingMove)
                    return true
                }
            }
        }

        // If center is available, take it
        if (state.squares['B2'] === null) {
            console.log('taking center')
            state.activeSquare = document.querySelector('#B2')
            return true
        }

        // Take any available corner
        const corners = ['A1', 'A3', 'C1', 'C3']
        const availableCorners = corners.filter(corner => state.squares[corner] === null)
        if (availableCorners.length > 0) {
            state.activeSquare = document.querySelector('#'+availableCorners[Math.floor(Math.random() * availableCorners.length)])
            return true
        }

        // Take any available edge
        const edges = ['A2', 'B1', 'B3', 'C2']
        const availableEdges = edges.filter(edge => state.squares[edge] === null)
        if (availableEdges.length > 0) {
            state.activeSquare = document.querySelector('#'+availableEdges[Math.floor(Math.random() * availableEdges.length)])
            return true
        }

        return null
    },

    handleSquare(state, val) {
        // Add visual feedback
        const xSquare = state.activeSquare.querySelector('.XSquare');
        const oSquare = state.activeSquare.querySelector('.OSquare');
        const openSquare = state.activeSquare.querySelector('.open');
        if (val) {
            state.squares[state.activeSquare.id] = "X"
            xSquare.style.display = 'block'
            oSquare.style.display = 'none'
            openSquare.style.display = 'none'
        } else {
            state.squares[state.activeSquare.id] = "O"
            xSquare.style.display = 'none'
            oSquare.style.display = 'block'
            openSquare.style.display = 'none'
        }
        this.commit('handleAnimate', 'checkSpace')
    },

    checkWin(state) {
        console.log('checking win', state.gamepiece)
        for (const pattern of state.winPatterns) {
            if (pattern.every(square => state.squares[square] === state.gamepiece)) {
                // this.commit('setGameLive', false);
                this.commit('setWinner', state.gamepiece)
                return true;
            }
        }
        
        // Check for draw
        if (Object.values(state.squares).every(square => square !== null)) {
            console.log('draw')
            //this.commit('setGameLive', false);
            this.commit('setWinner', 'draw');
            return true;
        }
        
        console.log('no result yet')
        return false;
    },

    setWinner(state, winner) {
        state.roundResults[state.round] = winner
        state.isRoundEnd = true
        const activeTally = document.getElementsByClassName('house')[state.round]
        winner == "X" ? activeTally.classList.add('won') : winner == 'O' ? activeTally.classList.add('lost') :  activeTally.classList.add('draw')
        this.commit('toggleStatus', { val: true, time: 30000 })
        setTimeout(() => {
            state.isRoundEnd && this.commit('handleProgress')
        }, 30000);
    },
    

    handleProgress(state) {
        if (state.round < 2){
            this.commit('handleFreeze', { val: true, time: 5000 })
            // Get all squares at once and reset their display
            state.question = 1
            state.round++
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
        
        if (playerWins === 3) {
            state.result = 'win';
        } else if (computerWins === 3) {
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
        state.attackQuestions = []
        state.attackQuestionIndex = -1
    },
    GA_DATAHANDLE(state, payload) {
        // state.gaData.category = payload.category
        // state.gaData.question = payload.question
        state.gaData.choice = payload.choice
        // window.dataLayer.push(state.gaData)
        // console.log(state.gaData.event)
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
        // val == 'start' ? window.dataLayer.push(state.gaStart) : window.dataLayer.push(state.gaResult)
        console.log(val === 'end' && state.gaResult)
    },
    setLeaderboard(state, payload) {
        state.leaderboard = payload
    },
    startBoardScroll(state) {
        state.boardScroll = true
        console.log('start')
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
    }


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
    // testCSRF({ commit, state }, payload) {
    //     this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
    //         .then((response) => {
    //             this.$axios.post(state.axiosLink + '/event-leaderboard/' + state.entry.event_id, state.formTest)
    //                 .then(res => {
    //                     commit('handleFormResponse', 'success')
    //                     commit('setLeaderboard', res.data)
    //                 }).catch(err => {
    //                     console.log(err)
    //                     commit('handleFormResponse', 'fail')
    //                 })
    //         })
    // }

}
