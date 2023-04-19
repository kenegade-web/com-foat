import data from '@/content/index.yml'
import dummy from '@/content/dummy.yml'
export const state = () => ({
    data,
    dummy,
    animate: '',
    view: 'intro',
    howto: false,
    modal: false,
    response: false,
    question: 1,
    questionBank: [],
    correct: [],
    incorrect: [],
    win: false,
    mid: false,
    end: false,
    freeze: false,
    started: false,
    timerGo: false,
    formResponse: '',
    restart: false,
    showForm: true,
    time: '',
    timeRaw: '',
    timeRestart: false,
    leaderboard: [],
    boardScroll: false,
    gaData: {
        event: 'QuestionAnswered',
        category: '',
        question: '',
        choice: '',
        value: 0,
    },
    gaStart: {
        event: "GameStart",
        gameId: "10G Spin"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "10G Spin",
        numCorrect: "",
        winLose: 0
    },
    entry: {
        event_id: '10g_event_day2',
        // event_id: 'mobile_event',
        display_name: '',
        email: '',
        ntid: '',
        score: 0,
        time: '',
        timeRaw: ''
    },
    axiosLink: 'https://games.renegadecommunications.com/game-api/public',
    // axiosLink: 'http://127.0.0.1:8000'
})


export const getters = {
    questionData: state => state.questionBank[state.question - 1],
    category: state => state.data.categories[state.category],
    introData: state => state.data.intro,
    outroData: state => state.data.results,
    formData: state => state.data.intro.form
}

export const mutations = {
    handleView(state) {
        switch (state.view) {
            case 'intro':
                state.howto ?
                    (state.view = 'game', this.commit('GA_STARTENDDATAPUSH', 'start')) :
                    state.howto = true
                break
            case 'game':
                state.modal = !state.modal
                state.end && (
                    this.commit('handleAnimate', 'ender'),
                    setTimeout(() => {
                        this.commit('handleEnd')
                    }, 2000)
                )
                break
            case 'outro':
                this.commit('handleAnimate', 'restart')
                break
        }
    },
    handleStart(state) {
        state.animate = 'introTrans'
    },
    handleAnimate(state, val) {
        state.animate = val
    },
    handleEnd(state) {
        state.view = 'outro'
        this.dispatch('postScore', state.entry)
    },
    handleRestart(state) {
        state.view = 'intro',
            state.howto = false,
            state.modal = false,
            state.response = false,
            state.animate = '',
            state.question = 1,
            state.questionBank = [],
            state.correct = [],
            state.incorrect = [],
            state.end = false,
            state.mid = false,
            state.win = false,
            state.timerGo = false,
            state.freeze = false,
            state.showForm = true,
            state.started = false,
            state.entry = {
                event_id: '10g_event_day2',
                display_name: '',
                email: '',
                ntid: '',
                score: 0,
                time: '',
                timeRaw: ''
            },
            state.timeRestart = false
        this.commit('setQuestions')
        state.restart = !state.restart
    },
    handleTimer(state) {
        state.started ? (state.timerGo = !state.timerGo, state.timeRestart = true) : this.commit('timerFirstGo');
        // state.entry.timeRaw = payload
    },
    timerFirstGo(state) {
        state.timerGo = !state.timerGo, state.started = true
    },
    setEntryTime(state, payload) {
        state.entry.time = payload.time
        state.entry.timeRaw = payload.timeRaw
    },
    setFreeze(state, val) {
        state.freeze = val
    },
    handleFreeze(state, { val, time }) {
        state.freeze = val
        setTimeout(() => this.commit('setFreeze', !val), time)
    },
    setQuestions(state) {
        let getRandom = () => [...Array(10).keys()].map(i => i).sort(() => Math.random() - 0.5)
        let random = getRandom()
        random.forEach(i => state.questionBank = [...state.questionBank, state.data.questions[i]])
            // state.questionBank = state.data.questions
    },
    handleAnswer(state, val) {
        if (val) {
            // correct
            state.correct = [...state.correct, state.question]
            state.gaData.value = 1
            state.entry.score++
        } else {
            // incorrect
            state.incorrect = [...state.incorrect, state.question]
            state.gaData.value = 0
        }
        state.gaData.category = state.questionBank[state.question - 1].category
        state.gaData.question = state.questionBank[state.question - 1]
            // end / win / lose
        state.question === 10 && (state.end = true, this.commit('GA_RESULTSET'))
        state.entry.score > 9 ? state.win = true :
            state.entry.score > 7 ? state.mid = true : null
    },
    handleResponse(state, val) {
        state.response = val
    },
    handleProgress(state) {
        state.question++
            state.response = false
    },
    //GOOGLE ANALYTICS STUFF
    GA_DATAHANDLE(state, payload) {
        state.gaData.category = payload.category
        state.gaData.question = payload.question
        state.gaData.choice = payload.choice
        window.dataLayer.push(state.gaData)
            // console.log(state.gaData.event)
    },
    GA_RESULTSET(state) {
        state.gaResult.numCorrect = state.correct.length
        state.correct > 7 ? state.gaResult.winLose = 1 : state.gaResult.winLose = 0
        this.commit('GA_STARTENDDATAPUSH', 'end')
    },
    GA_STARTENDDATAPUSH(state, val) {
        val == 'start' ? window.dataLayer.push(state.gaStart) : window.dataLayer.push(state.gaResult)
        console.log(val === 'end' && state.gaResult)
    },
    ///API CALLS & FORM STUFF
    setLeaderboard(state, payload) {
        state.leaderboard = payload
    },
    startBoardScroll(state) {
        state.boardScroll = true
    },
    setUser(state, payload) {
        state.entry.display_name = payload.display_name
        state.entry.email = payload.email
        state.entry.ntid = payload.ntid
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
                commit('setLeaderboard', res.data)
            }).catch(err => console.log(err))
    },
    postScore({ commit, state }, payload) {
        this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
            .then((response) => {
                this.$axios.post(state.axiosLink + '/event-leaderboard/' + state.entry.event_id, payload)
                    .then(res => {
                        commit('setLeaderboard', res.data)
                    }).catch(err => {
                        console.log(err)
                    })
            })
    },
}
