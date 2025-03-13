import data from '@/content/index.yml'
import dummy from '@/content/dummy.yml'
import bonus from '@/content/bonus.yml'
export const state = () => ({
    data,
    dummy,
    bonus,
    ////BONUS STUFF
    factIndex: 0,
    gamePart: 'intro',
    isIOS: false,
    showCadE: false,
    showResult: false,
    tempGolfVideoId: 1111111111,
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
    //////END BONUS STUFF
    animate: '',
    boardScroll: false,
    buffered: false,
    caddy: false,
    category: 1,
    categoryCorrect: [],
    correct: false,
    dev: false,
    end: false,
    end_rating: false,
    formResponse: '',
    freeze: false,
    gameLive: false,
    howto: false,
    leaderboard: [],
    mobile: false,
    modal: false,
    numCorrect: 0,
    playVideo: false,
    preNext: false,
    question: 0,
    // question: 8,
    questionBank: [],
    response: false,
    score: 0,
    showForm: true,
    showLeaderboard: false,
    showTally: false,
    started: false,
    swings: 0,
    time: '',
    timeraw: '',
    timeRestart: false,
    timerGo: false,
    update: '',
    video: 0,
    // video: 8,
    view: 'intro',
    viewLeader: false,
    watched: false,
    win: false,
    wrong: false,
    gaData: {
        event: 'QuestionAnswered',
        category: '',
        question: '',
        choice: '',
        value: 0,
    },
    gaStart: {
        event: "GameStart",
        gameId: "TPC 2025 Back Nine Event"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "TPC 2025 Back Nine Event",
        numCorrect: "",
        winLose: 0
    },
    entry: {
        event_id: 'back_nine_tpc_25',
        display_name: '',
        email: '',
        score: 0,
        hole: 9,
        rating_before: '',
        rating_after: ''
    },
    
    /////
    // axiosLink: 'http://api.monkeys.test',
    axiosLink: 'https://game-api.xcentercentral.com'
    // axiosLink: 'https://games.renegadecommunications.com/game-api/public',
})

export const getters = {
    questionData: state => state.data.questions[state.question],
    videoId: state => state.data.videos[state.video],
    introData: state => state.data.intro,
    outroData: state => state.data.results,
    introGolfData: state => state.bonus.golfIntro,
    golfShotResultData: state => state.bonus.golfShotResults,
    howToData: state => state.bonus.howTo,
    resultData: state => state.bonus.results,
    bonusVideoId: state => state.bonus.videos[state.video],
}

export const mutations = {
    ////BONUS STUFF
    checkIOS(state) {
        const userAgent = navigator.userAgent.toLowerCase();
        state.isIOS = /ipad|iphone|ipod/.test(userAgent) || 
            (/mac/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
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
        console.table(val)
        state.golfLanding = val[2]
        if (state.golfLanding !== 'safe') {
            state.golfResultRaw = 0
            state.golfResultString = 'Out of bounds'
            return
        }
        
        if (+val[0] < state.golfFinalResultRaw) {
            state.win = true
            state.golfFinalResultRaw = +val[0]
            state.golfFinalResult = val[1]
        } 
        state.golfResultRaw = val[0]
        state.golfResultString = val[1]
    },
    showResult(state, val) {
        state.showResult = val
    },
    updateGolf(state) {
        state.golfSwings < 3 && state.golfSwings++
    },
    handleFactIndex(state) {
        state.factIndex++
    },
    ////// END BONUS STUFF
    handleGameLive(state, payload) {
      state.gameLive = payload
    },
    handleView(state) {
        window.scrollTo(0, 1)
        switch (state.view) {
            case 'intro':
                state.howto ?
                    (state.view = 'game', this.commit('GA_STARTENDDATAPUSH', 'start')) :
                    state.howto = true
                break
            case 'game':
                // state.modal = !state.modal
                // state.end && (this.commit('handleAnimate', 'ender'), setTimeout(() => this.commit('handleEnd'), 2000))
                state.view = 'outro'
                this.commit('GA_RESULTSET')
                break
            case 'outro':
                state.view = 'golf'
                state.showTally = false
                state.end_rating = true
                break
            case 'golf':
                switch (state.gamePart) {
                    case 'intro':
                        state.gamePart = 'howto'
                        break
                    case 'howto':
                        state.gamePart = 'action'
                        break
                    case 'action':
                        this.commit('transitionSceneIn')
                        state.view = 'outro'
                        state.gamePart = 'done'
                        break
                    case 'done':
                        // setTimeout(() => {
                        //     this.dispatch('audio/handleAudio', {
                        //         mode: 'play',
                        //         audioId: 'music',
                        //     })
                        // }, 2800)
                        break
                }
                break
        }
    },
    handleLeader(state) {
      state.viewLeader = state.viewLeader ? state.viewLeader = false : true
    },
    handleEnd(state) {
        state.view = 'outro'
        this.dispatch('postScore', state.entry)
    },
    setRating(state, payload) {
      payload.version == 'before' ? state.entry.rating_before = payload.rating : (state.entry.rating_after = payload.rating, state.end_rating = true)
      this.dispatch('postUserData', state.entry)
      // state.rating = payload.rating
    },
    handleRating(state, payload) {
        this.commit('setRating')
    },

    handleMobile(state, val) {
        state.mobile = val
    },

    handlePlayVideo(state, val) {
        state.playVideo = val
    },

    handleBuffered(state, val) {
        state.buffered = val
    },
    handlePreNext(state, val) {
        state.preNext = val
    },
    handleSwings(state, val) {
        state.swings = val

    },
    handleWatched(state, val) {
        state.watched = val
        state.howto = false
    },

    handleAnimate(state, val) {
        state.animate = val
    },

    handleShowTally(state, val) {
        state.showTally = val
    },

    handleCaddy(state, val) {
        state.caddy = val
    },
    handleDev(state) {
        state.dev = !state.dev
    },

    handleRestart(state) {
        state.view = 'intro',
            state.howto = false,
            state.modal = false,
            state.response = false,
            state.animate = 'intro',
            state.category = 1,
            state.question = 1,
            state.questionBank = [],
            state.correct = [],
            state.incorrect = [],
            state.categoryCorrect = [],
            state.end = false,
            state.win = false,
            state.timerGo = false,
            state.freeze = false,
            state.showForm = true,
            state.started = false,
            state.entry = {
                event_id: 'back_nine_tpc_25',
                display_name: '',
                email: '',
                score: 0,
            },
            state.timeRestart = false,
            this.commit('setQuestions')
    },
    handleAnswer(state, val) {
        if (val) {
            // correct
            state.swings++
            if(state.swings === (+state.data.questions[state.question].par)) {
                state.score = state.score
                state.correct = true
                state.numCorrect++
                // dev
                console.table({swingsEqualsPar: state.swings === (+state.data.questions[state.question].par), par: +state.data.questions[state.question].par, swings: state.swings})
            } else {
                state.score = (+state.data.questions[state.question].par * -1) + state.swings + state.score
                state.correct = true
                // dev
                console.table({par: +state.data.questions[state.question].par * -1, swing: state.swings, score: (+state.data.questions[state.question].par * -1) + state.swings, final: state.score})
            }
          // state.gaData.value = 1
          state.entry.score = state.score
          state.entry.hole = state.data.questions[state.question].id
          this.dispatch('postScore')
        } else {
            // incorrect
            state.swings++

        }

    },
    handleModal(state, val) {
        state.modal = val
    },
    handleVideo(state) {
        state.video = state.video + 1
    },
    handleQuestion(state) {
        state.question++
        state.correct = false
        state.playVideo = false
    },
    setFreeze(state, val) {
        state.freeze = val
    },
    handleFreeze(state, { val, time }) {
        state.freeze = val
        setTimeout(() => this.commit('setFreeze', !val), time)
    },
    GA_DATAHANDLE(state, payload) {
        // state.gaData.category = payload.category
        state.gaData.question = payload.question
        state.gaData.choice = payload.choice
        state.gaData.value = payload.value
        window.dataLayer.push(state.gaData)
      },
    GA_DATAPUSH(state) {
        window.dataLayer.push(state.gaData)
    },
    GA_RESULTSET(state) {
        console.table(state.gaResult)
        state.gaResult.numCorrect = state.numCorrect
        state.score  <= -20 ? state.gaResult.winLose = 1 : state.gaResult.winLose = 0
        this.commit('GA_STARTENDDATAPUSH', 'end')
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
        console.log('start')
    },
    setUser(state, payload) {
      state.entry.display_name = payload.display_name
      state.entry.email = payload.email
      state.showForm = false
      this.dispatch('postUserData', state.entry)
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
    falseForm(state) {
        state.showForm = false
    },
    ////BONUS STUFF
    transitionSceneIn(state) {
        state.animate = 'transitionCoverIn'
        console.log('transitionSceneIn:', state.animate)
    },

    transitionSceneOut(state) {
        console.log('transitionSceneOut:', state.animate)
        this.commit('handleView')
        setTimeout(() => {
            this.commit('handleAnimate', 'transitionCoverOut')
        }, 1000);
    },

}
export const actions = {
    getLeaderboard({ commit, state }) {
        this.$axios.get(state.axiosLink + '/golf-event/' + state.entry.event_id)
            .then(res => {
                console.log(res.data)
                commit('setLeaderboard', res.data)
            }).catch(err => console.log(err))
    },
    postScore({ commit, state }) {
        this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
            .then((response) => {
                this.$axios.post(state.axiosLink + '/golf-event/' + state.entry.event_id, state.entry)
                    .then(res => {
                        commit('handleFormResponse', 'success')
                        commit('setLeaderboard', res.data)
                    }).catch(err => {
                        console.log(err)
                        commit('handleFormResponse', 'fail')
                    })
            })
    },
    postUserData({ commit, state }, payload) {
        this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
            .then((response) => {
                this.$axios.post(state.axiosLink + '/golf-event/' + state.entry.event_id, payload)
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
