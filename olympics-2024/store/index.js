import data from '@/content/index.yml'

export const state = () => ({
    data,
    animate: '',
    answer: false,
    bonus: 0,
    boardScroll: false,
    buffered: false,
    correct: 0,
    currentBoard: '',
    currentBonus: '',
    currentScore: '',
    firstLoad: true,
    formResponse: '',
    freeze: false,
    gamePart: 'intro',
    gameStop: true,
    gameLive: true,
    howto: true,
    intro: true,
    leaderboard: [],
    mobile: false,
    pastQuestions: [],
    playVideo: false,
    question: 1,
    questionBank: [],
    response: false,
    restart: false,
    round: 1,
    roundScore: 0,
    score: 0,
    summary: false,
    throws: 0,
    basketballTime: 0,
    timeBonus: 10,
    timerInterval: null,
    transitionPoint: 'out',
    vidProgress: 0,
    video: 1,
    videoId: 983327332,
    view: 'intro',
    win: false,
    watched: false,
    //
    missedBasket: true,
    hoopPositionList: [1,2,3,4,5],
    hoopPosition: 1,
    //
    gaData: {
        event: 'QuestionAnswered',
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
        score: 0
    },
    entry: {
        // event_id: 'cb_olympics',
        event_id: 'cb_olympics_test',
        medal: '',
        display_name: '',
        email: '',
        soccer: 0,
        archery: 0,
        basketball: 0,
        score: 0,
        correct: 0
    },
    axiosLink: 'https://game-api.xcentercentral.com'
    // axiosLink: 'http://localhost:3000/'
})

export const getters = {
    introData: state => state.data.intro,
    introSoccerData: state => state.data.soccerIntro,
    howtoSoccerData: state => state.data.howToSoccer,
    introArcheryData: state => state.data.archeryIntro,
    howtoArcheryData: state => state.data.howToArchery,
    introBasketballData: state => state.data.basketballIntro,
    howtoBasketballData: state => state.data.howToBasketball,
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
                state.firstLoad ? (state.firstLoad = false, this.dispatch('audio/handleAudio', {
                mode: 'play',
                audioId: 'music',
            })) : (
                    state.animate = 'intro',
                    state.view = 'form'
                )
                break
            case 'form':
                state.animate = 'video'
                state.view = 'video'
                setTimeout(() => {
                    this.dispatch('audio/handleAudio', {
                        mode: 'play',
                        audioId: 'spacetrans',
                    })
                }, 500);
                break
            case 'video':
                state.animate = 'feature-video'
                state.view = 'feature-video'
                break
            case 'feature-video':
                this.commit('GA_STARTENDDATAPUSH', 'start')
                state.view = 'soccer'
                state.videoId = 983327332
                break
            case 'soccer':
            case 'archery':
            case 'basketball':
                switch (state.gamePart) {
                    case 'intro':
                        state.gamePart = 'trivia'
                    break
                    case 'trivia':
                        state.gamePart = 'howto'
                        break
                    case 'howto':
                        state.gamePart = 'action'
                        break
                    case 'action':
                        this.commit('transitionSceneIn')
                        state.gamePart = 'done'
                        break
                        case 'done':
                            // state.view === 'soccer' ? this.commit('setNextGame') : (
                            state.view === 'soccer' || state.view === 'archery' ? this.commit('setNextGame') : (
                            state.videoId = 990303891,
                            this.commit('setFinalScore'),
                            state.view = 'outro',
                            this.commit('GA_RESULTSET')
                            ,setTimeout(() => {
                                this.dispatch('audio/handleAudio', {
                                    mode: 'play',
                                    audioId: 'music',
                                })
                            }, 2800)
                        )
                        break
                }
                break
            case 'outro':
            case 'restart':
                    state.animate = '',
                    state.answer = false,
                    state.bonus = 0,
                    state.correct = 0,
                    state.entry.archery = 0,
                    state.entry.basketball = 0,
                    state.entry.medal = '',
                    state.entry.score = 0,
                    state.entry.soccer = 0,
                    state.formResponse = '',
                    state.freeze = false,
                    state.gamePart = 'intro',
                    state.howto = false,
                    state.intro = false,
                    state.leaderboard = [],
                    state.playVideo = false,
                    state.question = 1,
                    state.questionBank = [],
                    state.response = false,
                    state.round = 1,
                    state.roundScore = 0,
                    state.score = 0,
                    state.summary = false,
                    state.throws = 0,
                    state.view = 'feature-video'
                    state.win = false,
                    this.commit('setQuestions')
                break
        }
    },
    transitionSceneIn(state) {
        state.animate = 'transitionCoverIn'
        console.log('transitionSceneIn:', state.animate)
    },

    transitionSceneOut(state) {
        console.log('transitionSceneOut:', state.animate)
        this.commit('handleView')
        setTimeout(() => {
            this.commit('setAnimate', 'transitionCoverOut')
        }, 1000);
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
        state.pastQuestions.length >= 24 ? state.pastQuestions = [] : state.pastQuestions = state.pastQuestions
        let old = state.pastQuestions
        const getRandom = () => [...Array(state.data.questions.length).keys()].filter((n) => !old.includes(n) && n !== 0 ).map(i => i).sort(() => Math.random() - 0.5)
        let arr = []
        let random = getRandom()
        random.forEach(i => arr = [...arr, state.data.questions[i]])
        state.questionBank = [...arr.slice(0, 12)]
        state.pastQuestions.length >= 24 ? state.pastQuestions = [] : state.pastQuestions = [...state.pastQuestions, ...random.slice(0, 12)]
    },
    // setQuestions(state) {
    //     state.pastQuestions.length >= 16 ? state.pastQuestions = [] : state.pastQuestions = state.pastQuestions
    //     let old = state.pastQuestions
    //     const getRandom = () => [...Array(state.data.questions.length).keys()].filter((n) => !old.includes(n) && n !== 0 ).map(i => i).sort(() => Math.random() - 0.5)
    //     let arr = []
    //     let random = getRandom()
    //     random.forEach(i => arr = [...arr, state.data.questions[i]])
    //     state.questionBank = [...arr.slice(0, 8)]
    //     state.pastQuestions.length >= 16 ? state.pastQuestions = [] : state.pastQuestions = [...state.pastQuestions, ...random.slice(0, 8)]
    // },

    nextQuestion(state) {
        state.response = false
        state.question++
    },

    handleAnswer(state, val) {
        val
            ? ( state.correct++,
                this.commit('handleThrows'),
                state.answer = true )
            : ( state.answer = false )
        state.question <= 1
            && ( state.howto = true )
    },

    handleNext(state) {
        //////////////////////CHEKC THIS ONCE WE HAVE ALL GAMES SET UP
        state.question === 5
            ? state.view = 'outro'
            : null
        state.summary = false
    },

    setNextGame(state) {
        this.commit('setScore')
        state.throws = 0
        state.roundScore = 0
        state.gamePart = 'intro'

////// 2 GAME VERSION
        //state.question = 5
/////
        state.question = state.view === 'archery'  ? 9 : 5

    ////// 2 GAME VERSION
        // state.view = 'archery'
/////
        state.view = state.view === 'archery'  ? 'basketball' : 'archery'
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
        state.gameStop = val       
    },

    resetTimeBonus(state) {
        state.view === 'basketball' ? state.timeBonus = (10 + state.throws * 5) : state.timeBonus = 10
    },

    setTimer(state) {
        state.timeBonus--
        console.log(state.timeBonus)
    },

    setTimeBonus(state, val) {
        state.view === 'basketball' ? state.timeBonus = (10 + state.throws * 5) :
        state.timeBonus = val
    },

    handleTimerInterval(state, interval) {
        state.timerInterval = interval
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

    setFinalScore(state) {
        state.medal = state.score >= 120 ? 'gold' : state.score >= 80 ? 'silver' : state.score >= 40 ? 'bronze' : 'bronze'
        state.entry.score = state.score
        state.entry.correct = state.correct
        state.entry.medal = state.medal
        this.dispatch('postScore')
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
            state.summary = true,
            state.entry[state.view] = state.roundScore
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
    },
    handleGameLive(state, payload) {
      state.gameLive = payload
    },
    startBoardScroll(state) {
        state.boardScroll = true
        console.log('start')
    },

    handleMobile(state, val) {
        state.mobile = val
    },
    //
    setMissedBasket(state, val) {
        state.missedBasket = val
    },
    setHoopPosition(state, val) {
        // let pos = [1,2,3,4,5].filter((n) => n !== val).map((i) => i).sort(() => Math.random() - 0.5)
        let pos = [...state.hoopPositionList]
        pos.length > 1 ? state.hoopPositionList = pos.slice(1) : state.hoopPositionList = [1,2,3,4,5]
        state.hoopPosition = state.hoopPositionList[0]
    },
    setBasketballScore(state, val) {
        state.roundScore += val
    },
    handleDevBasketball(state) {
        state.view = 'basketball'
        state.gamePart = 'trivia'
        state.question = 4
        state.throws = 4
    },
    //GOOGLE ANALYTICS STUFF
    GA_DATAHANDLE(state, payload) {
        state.gaData.question = payload.question
        state.gaData.choice = payload.choice
        state.gaData.value = payload.correct
        window.dataLayer.push(state.gaData)
    },
    GA_RESULTSET(state) {
        state.gaResult.numCorrect = state.correct
        state.gaResult.score = state.score
        this.commit('GA_STARTENDDATAPUSH', 'end')
    },
    GA_STARTENDDATAPUSH(state, val) {
        val == 'start' ? window.dataLayer.push(state.gaStart) : window.dataLayer.push(state.gaResult)
    },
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
    getLeaderboard({ commit, state }) {
        // commit('setLeaderboard', state.dummy)
        this.$axios.get(state.axiosLink + '/olympics-2024/' + state.entry.event_id)
            .then(res => {
                commit('setLeaderboard', res.data)
            }).catch(err => console.log(err))
    },
    // getLeaderboard({ commit, state }, payload) {
    //     this.$axios.get(state.axiosLink + '/biggame-leaderboard', payload)
    //         .then(res => {
    //             console.log(res.data)
    //             commit('setLeaderboard', res.data)
    //         }).catch(err => console.log(err))
    // },
    postUserData({ commit }) {
        commit('handleFormResponse', 'success')
    },
    goToLeaderboard({ commit }) {
        window.location.href = './leaderboard'
    },
    postScore({ commit, state }) {
        this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
            .then((response) => {
                this.$axios.post(state.axiosLink + '/olympics-2024/cb_olympics', state.entry)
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