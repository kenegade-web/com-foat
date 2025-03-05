import data from '@/content/index.yml'

export const state = () => ({
    data,
    animate: '',
    answer: false,
    bonus: 0,
    boardScroll: false,
    buffered: false,
    currentBoard: '',
    currentBonus: '',
    currentScore: '',
    firstLoad: true,
    formResponse: '',
    freeze: false,
    gamePart: 'chooseClub',
    gameStop: true,
    gameLive: true,
    howto: true,
    intro: true,
    leaderboard: [],
    mobile: false,
    playVideo: false,
    powerUpUsed: false,
    showPowerUp: false,
    powerUpIndex: 0,
    question: 1,
    response: false,
    restart: false,
    round: 1,
    roundScore: 0,
    score: 0,
    showCadE: false,
    showResult: false,
    summary: false,
    throws: 0,
    timeBonus: 10,
    transitionPoint: 'out',
    vidProgress: 0,
    video: 1,
    videoId: 983327332,
    tempGolfVideoId: 1111111111,
    view: 'intro',
    watched: false,
    win: false,
    gaData: {
        event: 'QuestionAnswered',
        question: '',
        choice: '',
        value: 0,
    },
    gaStart: {
        event: "GameStart",
        gameId: "TPC Skills Challenge"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "TPC Skills Challenge",
        distance: ""
    },
    entry: {
        event_id: 'tpc_players',
        display_name: '',
        first_name: '',
        last_name: '',
        email: '',
        distance: '',
        distance_raw: 1000000,
        marketing: '1'
    },
    // axiosLink: 'http://localhost:3000/'
    axiosLink: 'https://game-api.xcentercentral.com',
    // x_x
    golfPower: 0,
    golfDirection: 0,
    golfWind: [],
    golfVideo: false,
    golfVideoId: '',
    golfShot: '',
    golfSwings: 0,
    golfBlock: 0,
    golfResultRaw: 0,
    golfResultString: '',
    golfFinalResultRaw: 100000,
    golfFinalResultString: '',
    golfLanding: '',
    playVideo: false,
    buffered: false,
    watched: false,
})

export const getters = {
    introData: state => state.data.intro,
    introGolfData: state => state.data.golfIntro,
    golfShotResultData: state => state.data.golfShotResults,
    howToData: state => state.data.howTo,
    powerUpData: state => state.data.powerUps,
    formData: state => state.data.form,
    leaderboardData: state => state.leaderboard,
    resultData: state => state.data.results,
    videoId: state => state.data.videos[state.video],
}
export const mutations = {
    handleView(state, val) {
        console.log('handleView:', state.view)
        if(val) {
            state.view = val
            return
        }
        switch (state.view) {
            case 'intro':
                    state.view = 'golf'
                    setTimeout(() => {
                        this.commit('showCadE', true) 
                    }, 3000);
                break
            // case 'form':
            case 'video':
                state.animate = 'feature-video'
                state.view = 'feature-video'
                break
            case 'feature-video':
                this.commit('GA_STARTENDDATAPUSH', 'start')
                state.view = 'golf'
                state.videoId = 983327332
                break
            case 'golf':
                switch (state.gamePart) {
                    case 'chooseClub':
                        state.gamePart = 'intro'
                        state.showCadE = false
                        break
                    case 'intro':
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
                        // state.videoId = 990303891
                        // this.commit('setFinalScore')
                        state.view = 'outro'
                        this.commit('GA_RESULTSET')
                        // setTimeout(() => {
                        //     this.dispatch('audio/handleAudio', {
                        //         mode: 'play',
                        //         audioId: 'music',
                        //     })
                        // }, 2800)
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
                    state.win = false
                break
        }
    },

    // x_x
    setPower(state, val) {
        state.golfPower = val
    },
    setDirection(state, val) {
        state.golfDirection = val
    },
    setWind(state, val) {
        state.golfWind = val
    },
    setShot(state, val) {
        state.golfShot = val
    },
    setVideo(state, val) {
        state.golfVideo = val
    },
    setVideoId(state, val) {
        state.golfVideoId = val
    },
    setTempVideoId(state, val) {
        state.tempGolfVideoId = val
    },
    setBlock(state, val) {
        state.golfBlock = val
    },
    setResult(state, val) {
        if (+val[0] < state.golfFinalResultRaw) {
            state.golfFinalResultRaw = +val[0]
            state.golfFinalResultString = val[1]
        } 
        state.golfResultRaw = val[0]
        state.golfResultString = val[1]
        state.golfLanding = val[2]
    },
    showResult(state, val) {
        state.showResult = val
    },
    showPowerUp(state, val) {
        state.showPowerUp = val
    },
    updateGolf(state) {
        state.golfSwings < 3 && state.golfSwings++
    },
    setPowerUp(state, val) {
        state.powerUpIndex = val
        state.powerUpUsed = true
        this.commit('showPowerUp', true)
        this.commit('setVideoId', state.data.powerUps[state.powerUpIndex].video)
    },
    handleVideo(state) {
        state.video = state.video + 1
    },
    handleBuffered(state, val) {
        state.buffered = val
    },
    handlePlayVideo(state, val) {
        state.playVideo = val
    },
    handleWatched(state, val) {
        state.watched = val
    },
    // 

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

    handleResponse(state, val) {
        state.response = val
    },

    handleProgress(state) {
        state.score <= 120
            ? state.win = true
            : state.win = false
    },
    showCadE(state, val) {
        state.showCadE = val
        this.commit('setAnimate', 'cad-e')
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


    setScore(state) {
        console.log('setScore:', state.roundScore)
        state.score += state.roundScore
    },

    setRoundScore(state, val) {
        state.roundScore += val += state.timeBonus
    },

    setFinalScore(state) {
        state.medal = state.score >= 275 ? 'gold' : state.score >= 175 ? 'silver' : state.score >= 100 ? 'bronze' : 'none'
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
            (state.formResponse = state.data.form.formResponse, setTimeout(() => {
                this.commit('handleView')
            }, 2000)) :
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
    postUserData({ commit, state}) {
        this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
            .then((response) => {
                this.$axios.post(state.axiosLink + '/cb-skills', state.entry)
                    .then(res => {
                        commit('handleFormResponse', 'success')
                        commit('setLeaderboard', res.data)
                    }).catch(err => {
                        console.log(err)
                        commit('handleFormResponse', 'fail')
                    })
                commit('handleFormResponse', 'success')
            })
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