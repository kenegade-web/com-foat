import data from '@/content/index.yml'
import dummy from '@/content/dummy.yml'
export const state = () => ({
    data,
    dummy,
    view: 'game',
    animate: '',
    modal: false,
    dock: 'false',
    intro: 1,
    outro: false,
    carl: 0,
    round: 1,
    players: 1,
    current: '',
    complete: [0,0,0,0,0,0,0],
    matchRight: [0],
    pickRight: [0],
    firstMatch: 0,
    form: false,
    formResponse: '',
    prevMatch: 0,
    wonPhone: false,
    wonMatch: false,
    wonPick: false,
    wrongPhone: false,
    lastMinute: false,
    result: '',
    boardSize: {},
    modalSize: {},
    //
    freeze: false,
    leaderboard: [],
    boardScroll: false,
    showLeaderboard: false,
    time: '',
    timeRaw: '',
    timerGo: false,
    timeStopped: false,
    timeRestart: false,
    gaData: {
        event: 'QuestionAnswered',
        category: '',
        question: '',
        choice: '',
        value: 0,
    },
    gaStart: {
        event: "GameStart",
        gameId: "Elite Love That Mobile"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "Elite Love That Mobile",
        numCorrect: "",
        winLose: 0
    },
    entry: {
        event_id: 'elite_mobile_event',
        display_name: '',
        email: '',
        score: 0,
        time: '',
        timeRaw: ''
    },
    formTest: {
        event_id: 'elite_mobile_event',
        display_name: 'Kenbot',
        email: 'kenegade@gmail.com',
        score: 22,
        time: '00:00:03',
        timeRaw: '0202020'
    },
    axiosLink: 'http://api.monkeys.test',
    // axiosLink: 'https://game-api.xcentercentral.com'
    // axiosLink: 'https://games.renegadecommunications.com/game-api/public',
})

export const getters = {
    tasks: state => state.data.tasks,
    taskData: state => state.data.questions['round-'+state.round],
    introData: state => state.data.intro,
    outroData: state => state.data.results,
}

export const mutations = {

    handleView(state) {
        switch (state.view) {
            case 'game':
                state.intro = 0
                state.animate = 'intro'
                setTimeout(() => this.commit('handleTimer'), 1500)
                break
        }
    },

    handleRestart(state) {},

    handleAnimate(state, val) {
        state.animate = val
    },

    handleModal(state) {
        state.modal = !state.modal
    },

    handleIntro(state) {
        state.intro++
    },

    handlePlayers(state, val) {
      console.log(val)
      state.players = val
    },

    handleCurrent(state, val) {
        state.modal = true
        state.current = val
        state.animate = 'modal'
    },

    handleComplete(state, val) {
        state.current === 1 && (state.complete[1] = 1)
        state.current === 2 && val === 'correct' && (state.complete[2] = 1)
        state.current === 3 && val === 'correct' && (state.complete[3] = 1)
        state.current === 4 && val === 'correct' && (state.complete[4] = 1)
        state.current === 5 && state.complete[1] && (state.complete[5] = 1)
        state.current === 6 && (state.complete[6] = 1)
        state.current === 7 && (state.complete[7] = 1)
        state.current === 9 && state.carl < 3 && state.modal && state.carl++
        state.complete.length === 8 && state.complete.reduceRight((a, b) => a + b) === 7 && setTimeout(() => this.commit('handleEnd'), 1500)
    },

    setBoardSize(state, payload) {
        state.boardSize = {width: payload[0] + 'px', height: payload[1] + 'px'}
        state.modalSize = {width: (payload[0] - 50) + 'px', height: (payload[1] - 50) + 'px'}

    },

    handleMatch(state, val) {
        state.firstMatch === 0
        ? (state.firstMatch = +val.target.dataset.match, state.prevMatch = val.target)
        : state.firstMatch === +val.target.dataset.match
            ? (state.matchRight = [+val.target.dataset.match, ...state.matchRight],
                (state.firstMatch = 0))
            : state.firstMatch = 0

            const all = [0,1,2,3,4,5]
            all.every(el => state.matchRight.includes(el)) && (state.wonMatch = true)
    },

    handleEnd(state) {
        state.result = 'win'
        state.outro = true
        state.animate = 'outro'
    },

    handlePick(state, val) {
        state.pickRight.includes(+val.currentTarget.dataset.pick)
            ? (state.pickRight.splice(state.pickRight.indexOf(+val.currentTarget.dataset.pick), 1))
            : state.pickRight = [+val.currentTarget.dataset.pick, ...state.pickRight]

            state.pickRight.reduceRight((a, b) => a + b) === 15 && state.pickRight.length === 6 && (state.wonPick = true)
    },

    handlePhone(state, val) {
        val ? state.wrongPhone = true : state.wonPhone = true
    },

    preloadImages(state, val) {
        let dir = process.env.NODE_ENV === "production" ? '/solutions-search/game/img/' : '/img/'
        let imgs = []
        val.forEach(img => (imgs = [...imgs, `${dir}${img}`]))
        imgs.forEach(path => (new Image().src = path))
    },

    lastMinute(state) {
        state.lastMinute = true
    },

    handleTimer(state) {
        this.commit('timerFirstGo')
        // state.entry.timeRaw = payload
    },

    showForm(state) {
        state.form = true
    },
    stopTimer(state) {
        state.timeStopped = true
        state.result = 'lose',
        state.outro = true,
        state.animate = 'outro'
    },

    timerFirstGo(state) {
        state.timerGo = !state.timerGo, state.started = true
    },

    handleFreeze(state, { val, time }) {
        state.freeze = val
        setTimeout(() => this.commit('setFreeze', !val), time)
    },

    setEntryTime(state, payload) {
        state.entry.time = payload.time
        state.entry.timeRaw = payload.timeRaw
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
      this.dispatch('postScore', state.entry)
        // state.form = false
    },
    // handleForm(state, payload) {
    //     state.entry.display_name = payload.display_name
    //     state.entry.email = payload.email
    // },
    handleFormResponse(state, val) {
        val === 'success' ?
            state.formResponse = state.data.form.formResponse :
            state.formResponse = 'Something went wrong.<br>Please try again.'
    },
    GA_DATAHANDLE(state, payload) {
        state.gaData.category = payload.category
        state.gaData.question = payload.question
        state.gaData.choice = payload.choice
        window.dataLayer.push(state.gaData)
        console.log(state.gaData.event)
    },
    GA_RESULTSET(state) {
        state.gaResult.numCorrect = state.correct.length
        state.correct.length === 15 ? state.gaResult.winLose = 1 : state.gaResult.winLose = 0
        this.commit('GA_STARTENDDATAPUSH', 'end')
    },
    GA_STARTENDDATAPUSH(state, val) {
        // val == 'start' ? window.dataLayer.push(state.gaStart) : window.dataLayer.push(state.gaResult)
        // console.log(val === 'end' && state.gaResult)
    }


}
export const actions = {

    setPlayersAndForm({ commit }, val) {
      commit('handlePlayers', val)
      commit('showForm', true)
    },

    pushData: ({ commit }) => {
        commit('GA_DATAPUSH')
    },
    getLeaderboard({ commit, state }) {
        this.$axios.get(state.axiosLink + '/event-leaderboard/'+ state.entry.event_id)
            .then(res => {
                console.log(res.data)
                commit('setLeaderboard', res.data)
            }).catch(err => console.log(err))
    },
    postScore({ commit, state }, payload) {
        this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
        .then((response) => {
        this.$axios.post(state.axiosLink + '/event-leaderboard/'+ state.entry.event_id, payload)
            .then(res => {
                commit('handleFormResponse', 'success')
                commit('setLeaderboard', res.data)
            }).catch(err => {
                console.log(err)
                commit('handleFormResponse', 'fail')
            })
            })
    },
    testCSRF({ commit, state }, payload) {
        this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
            .then((response) => {
                this.$axios.post(state.axiosLink + '/event-leaderboard/'+ state.entry.event_id, state.formTest)
                    .then(res => {
                        commit('handleFormResponse', 'success')
                        commit('setLeaderboard', res.data)
                    }).catch(err => {
                        console.log(err)
                        commit('handleFormResponse', 'fail')
                    })
            })
    }

}
