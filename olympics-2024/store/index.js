import data from '@/content/index.yml'

export const state = () => ({
    data,
    animate: '',
    answer: false,
    bonus: 0,
    buffered: false,
    correct: 0,
    currentBoard: '',
    currentBonus: '',
    currentScore: '',
    firstTime: true,
    formResponse: '',
    freeze: false,
    gamePart: 'action',
    gameStop: true,
    halftime: false,
    howto: true,
    intro: true,
    leaderboard: [],
    pastQuestions: [],
    playVideo: false,
    question: 1,
    questionBank: [],
    response: false,
    restart: false,
    round: 1,
    roundScore: 0,
    score: 0,
    showLeaderboard: false,
    summary: false,
    throws: 0,
    timeBonus: 10,
    timerInterval: null,
    vidProgress: 0,
    video: 1,
    view: 'soccer',
    win: false,
    watched: false,
    gaData: {
        event: 'QuestionAnswered',
        category: '',
        question: '',
        choice: '',
        value: 0,
    },
    gaStart: {
        event: "GameStart",
        gameId: "CB Olympics"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "CB Olympics",
        numCorrect: "",
        winLose: 0
    },
    entry: {
        event_id: 'cb_olmypics',
        display_name: '',
        email: '',
        score: 0,
    },
    axiosLink: 'https://game-api.xcentercentral.com'
    // axiosLink: 'http://localhost:3000/'
})

export const getters = {
    introData: state => state.data.intro,
    howtoData: state => state.data.howto,
    formData: state => state.data.form,
    leaderboardData: state => state.leaderboard,
    resultData: state => state.data.results,
    questionData: state => state.questionBank[state.question - 1],
    videoId: state => state.data.videos[state.video],
}
export const mutations = {
    handleView(state) {
        console.log('handleView:', state.view)
        switch (state.view) {
            case 'intro':
                    // state.animate = 'title';
                state.view = 'form';
                state.animate = 'form'
                break
            case 'form':
                state.animate = 'video';
                state.view = 'video';
                break
            case 'video':
                state.animate = 'feature-video'
                state.view = 'feature-video'
                break
            case 'feature-video':
                state.view = 'soccer'
                state.gamePart = 'trivia'
                break
            case 'soccer':
                state.gamePart === 'action' ? this.commit('setNextGame') : (state.gamePart = 'action')
                break
            case 'archery':
                state.gamePart === 'action' ? (state.gamePart = 'trivia', state.view = 'outro', state.response = false) : (state.gamePart = 'action')
                break
            case 'partone':
                if (state.howto) {
                    state.view = 'howto'
                } else {
                    state.view = 'soccer',
                    state.response = false
                }
                state.summary = false
                break
            case 'outro':
            case 'restart':
                !state.restart
                ? ( state.view = 'form',
                    state.animate = 'form' )
                : (
                    state.intro = false,
                    state.response = false,
                    state.howto = false,
                    state.animate = '',
                    state.score = 0,
                    state.roundScore = 0,
                    state.correct = 0,
                    state.halftime = false,
                    state.throws = 3,
                    state.bonus = 0,
                    state.win = false,
                    state.question = 1,
                    state.questionBank = [],
                    state.answer = false,
                    state.colors = [0, 1],
                    state.icons = [1, 2],
                    state.currentScore = '',
                    state.currentBonus = '',
                    state.currentBoard = '',
                    state.firstTime = true,
                    state.freeze = false,
                    state.formResponse = '',
                    state.leaderboard = [],
                    state.showLeaderboard = false,
                    state.token = '',
                    this.commit('setQuestions'),
                    state.view = 'partone',
                    state.restart = false
                )
                break
        }
    },

    showLeaderboard(state) {
        state.showLeaderboard = true
    },

    hideLeaderboard(state) {
        state.showLeaderboard = false
        state.view === 'form' && (state.animate = 'fixLeader')
    },

    handleDev(state) {
        state.view = 'form'
    },
    handleVideo(state) {
        state.video = state.video + 1
    },
    handlePlayVideo(state) {
        state.playVideo = true
    },
    handleBuffered(state, val) {
        state.buffered = val
    },
    setQuestions(state) {
        console.log('setQuestions')
        let old = state.pastQuestions
        const getRandom = () => [...Array(state.data.questions.length).keys()].filter((n) => !old.includes(n) && n !== 0 ).map(i => i).sort(() => Math.random() - 0.5)
        let arr = []
        let random = getRandom()
        console.table(random)
        random.forEach(i => arr = [...arr, state.data.questions[i]])
        state.questionBank = [...arr.slice(0, 10)]
        state.pastQuestions.length >= 16 ? state.pastQuestions = [] : state.pastQuestions = [...state.pastQuestions, ...random.slice(0, 10)]
    },

    nextQuestion(state) {
        state.response = false
        state.question++

    },

    handleAnswer(state, val) {
        val
            ? (state.correct++,
                this.commit('handleThrows'),
                state.answer = true )
            : ( state.answer = false )
        state.question <= 1
            && ( state.howto = true )
    },

    handleNext(state) {
        state.question === 5
            ? state.view = 'outro'
            : state.question === 3
                ? state.halftime = true
                : state.view = 'partone'
        state.summary = false
    },

    setNextGame(state) {
        this.commit('setScore')
        state.throws = 0
        state.roundScore = 0
        state.question = 5
        state.gamePart = 'trivia'
        state.view = 'archery'
        state.response = false
        state.summary = false
        state.round++
    },

    handleResponse(state, val) {
        state.response = val
    },

    handleProgress(state) {
        state.score <= 120
            ? state.win = true
            : state.win = false
    },

    setVidProgress(state, val) {
        state.vidProgress = val
    },

    setFirstTime(state) {
        state.firstTime = false
    },

    handleRestart(state) {
        state.restart = true
    },

    setFreeze(state, val) {
        state.freeze = val
    },

    handleFreeze(state, { val, time }) {
        state.freeze = val
        setTimeout(() => this.commit('setFreeze', !val), time)
    },

    handleGameStop(state, val) {
        console.log('handleGameStop!')
        state.gameStop = val       
    },

    resetTimeBonus(state) {
        state.timeBonus = 10
    },

    setTimer(state) {
        state.timeBonus--
        console.log(state.timeBonus)
    },

    setTimeBonus(state, val) {
        state.timeBonus = val
    },

    handleTimerInterval(state, interval) {
        state.timerInterval = interval
        // state.timerInterval()
    },

    clearTimerInterval(state) {
        clearInterval(state.timerInterval)
        state.timerInterval = null
        console.log('cleared')
    },

    setScore(state) {
        state.score += state.roundScore
    },

    setRoundScore(state, val) {
        state.roundScore += val += state.timeBonus
    },

    resetBonus(state) {
        state.throws -= 1
        state.bonus = 0
    },

    setThrows(state) {
        state.throws > 0 && state.throws-- 
    },
    
    handleSummary(state) {
        state.throws === 0 && (
            state.animate = 'summary',
            state.summary = true
        )
    },

    handleThrows(state) {
        state.throws++
        (state.correct === 4 || state.correct === 8) && state.throws++
    },

    setAnimate(state, val) {
        state.animate = val
    },

    setLeaderboard(state, payload) {
        state.leaderboard = payload
    },

    setToken(state, payload) {
        state.token = payload
    },

    setUser(state, payload) {
        state.entry.display_name = payload.display_name
        state.entry.email = payload.email
        state.showForm = false
        this.dispatch('postUserData', state.entry)
    },

    handleFormResponse(state, val) {
        val === 'success' ?
            state.formResponse = state.data.form.formResponse :
            state.formResponse = 'Something went wrong.<br>Please try again.'
    }

}
export const actions = {
    goTimer({ state, commit }) {
        const interval = setInterval(() => {
            commit('setTimer')
            if(state.timeBonus <= 0 || state.gameStop) {
                this.commit('clearTimerInterval')
            }
        }, 1000);
        commit('handleTimerInterval', interval)
    },
    getLeaderboard({ commit, state }, payload) {
        this.$axios.get(state.axiosLink + '/biggame-leaderboard', payload)
            .then(res => {
                console.log(res.data)
                commit('setLeaderboard', res.data)
            }).catch(err => console.log(err))
    },
    postUserData({ commit }) {
        commit('handleFormResponse', 'success')
    },
    // postUserData({ commit, state }, payload) {
    //     this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
    //         .then((response) => {
    //             this.$axios.post(state.axiosLink + '/cb-olympics/' + state.entry.event_id, payload)
    //                 .then(res => {
    //                     commit('handleFormResponse', 'success')
    //                     commit('setLeaderboard', res.data)
    //                 }).catch(err => {
    //                     console.log(err)
    //                     commit('handleFormResponse', 'fail')
    //                 })
    //         })
    // },
    postScore({ commit, state }, payload) {
        this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
            .then(() => {
                this.$axios.post(state.axiosLink + '/biggame-leaderboard', payload)
                    .then(res => {
                        console.log(res.data)
                        commit('handleFormResponse', 'success')
                        commit('setLeaderboard', res.data)
                    }).catch(err => {
                        console.log(err)
                        commit('handleFormResponse', 'fail')
                    })
            })
    }
}