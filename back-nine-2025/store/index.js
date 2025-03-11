import data from '@/content/index.yml'
import dummy from '@/content/dummy.yml'
export const state = () => ({
    animate: '',
    boardScroll: false,
    buffered: false,
    caddy: false,
    category: 1,
    categoryCorrect: [],
    correct: false,
    data,
    dev: false,
    dummy,
    end: false,
    end_rating: false,
    formResponse: '',
    freeze: false,
    gameLive: false,
    howto: false,
    leaderboard: [],
    mobile: false,
    modal: false,
    playVideo: false,
    preNext: false,
    question: 7,
    // question: 0,
    questionBank: [],
    response: false,
    score: -22,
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
    video: 7,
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
        gameId: "TPC Event"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "TPC Event",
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
    formTest: {
        event_id: 'back_nine_tpc_25',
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
    questionData: state => state.data.questions[state.question],
    videoId: state => state.data.videos[state.video],
    introData: state => state.data.intro,
    outroData: state => state.data.results
}

export const mutations = {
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
    }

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
