import data from '@/content/index.yml'
export const state = () => ({
    data,
    view: 'intro',
    howto: false,
    modal: false,
    response: false,
    questionBank: [],
    end: false,
    win: false,
    freeze: false,
    started: false,
    timerGo: false,
    formResponse: '',
    showForm: true,
    time: '',
    timeRaw: '',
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
        gameId: "10G Spin"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "10G Spin",
        numCorrect: "",
        winLose: 0
    },
    entry: {
        event_id: '10g_event',
        display_name: '',
        email: '',
        score: 0,
        time: '',
        timeRaw: ''
    },
    axiosLink: 'https://games.renegadecommunications.com/game-api/public',
    // axiosLink: 'https://game-api.xcentercentral.com'
})


export const getters = {
    questionData: state => state.questionBank[state.question - 1],
    category: state => state.data.categories[state.category],
    introData: state => state.data.intro,
    outroData: state => state.data.results,
    formData: state => state.data.howto.form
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
        }
    },
    handleEnd(state) {
        state.view = 'outro'
        this.dispatch('postScore', state.entry)
    },
    handleTimer(state) {
        state.started ? (state.timerGo = !state.timerGo, state.timeRestart = true) : setTimeout(() => {
            this.commit('timerFirstGo')
        }, 3000);
        // state.entry.timeRaw = payload
    },
    timerFirstGo(state) {
        state.timerGo = !state.timerGo, state.started = true
    },
    setQuestions(state) {
        let getRandom = () => [...Array(10).keys()].map(i => i).sort(() => Math.random() - 0.5)
        let random = getRandom()
        random.forEach(i => state.questionBank = [...state.questionBank, state.data.questions[i]])
    },
    setFreeze(state, val) {
        state.freeze = val
    },
    handleFreeze(state, { val, time }) {
        state.freeze = val
        setTimeout(() => this.commit('setFreeze', !val), time)
    },
    setEntryTime(state, payload) {
        state.entry.time = payload.time
        state.entry.timeRaw = payload.timeRaw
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
    },
    setLeaderboard(state, payload) {
        state.leaderboard = payload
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
export const actions = {}