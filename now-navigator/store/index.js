import data from '@/content/index.yml'
export const state = () => ({
    data,
    animate: '',
    view: 'intro',
    howto: false,
    modal: false,
    response: false,
    characterIndex: 1,
    characterBank: [],
    selectedCharacter: 'none',
    selectedCharacterName: '',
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
        gameId: "Now Navigator"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "Now Navigator",
        numCorrect: "",
        winLose: 0
    },
    entry: {
        event_id: 'now_navigator',
        // event_id: 'mobile_event',
        display_name: '',
        email: '',
        ntid: '',
        score: 0,
        time: '',
        timeRaw: ''
    },
    // axiosLink: 'https://games.renegadecommunications.com/game-api/public',
    // axiosLink: 'http://127.0.0.1:8000'
})


export const getters = {
    characterData: state => state.characterBank[state.characterIndex - 1],
    introData: state => state.data.intro,
    outroData: state => state.data.results,
    formData: state => state.data.intro.form
}

export const mutations = {
    handleView(state) {
        switch (state.view) {
            case 'intro':
                state.view = 'trans'
                break
            case 'trans':
                state.view = 'game'
                state.response = false
                this.commit('handleAnimate', 'spinLeft')
                this.commit('handleFreeze', { val: true, time: 4500 })
            ///THESE 2 Timeouts are just to hack the watcher in the character module to show the characters, then hide the unselected ones.
                setTimeout(() => { this.commit('setCharacterName','reset') }, 1)
                setTimeout(() => { this.commit('setCharacterName', 'selected') }, 4500)
            ////////    
                break
            case 'game':
                state.end ?  (
                    // this.commit('handleAnimate', 'ender'),
                    // setTimeout(() => {
                        this.commit('handleEnd')
                    // }, 2000)
                ) : (this.commit('setNextCharacter'), state.view ='trans') 
                break
            case 'outro':
                this.commit('handleAnimate', 'restart')
                break
        }
    },
    handleStart(state) {
        state.animate = 'introTrans'
        // state.view = 'trans'
    },
    handleAnimate(state, val) {
        state.animate = val
    },
    handleEnd(state) {
        state.view = 'outro'
        // this.dispatch('postScore', state.entry)
    },
    handleRestart(state) {
        state.view = 'intro',
            state.response = false,
            state.animate = '',
            state.characterIndex = 1,
            state.characterBank = [],
            state.correct = [],
            state.incorrect = [],
            state.end = false,
            state.freeze = false,
            state.entry = {
                event_id: 'now_navigator',
                display_name: '',
                email: '',
                ntid: '',
                score: 0,
                time: '',
                timeRaw: ''
            },
        state.timeRestart = false
        this.commit('setCharacters')
        state.restart = !state.restart
    },
    handleTimer(state) {
        state.started ? (state.timerGo = !state.timerGo, state.timeRestart = true) : this.commit('timerFirstGo')
        // state.entry.timeRaw = payload
    },
    setNextCharacter(state, val) {
        state.characterIndex++
        state.characterIndex == state.characterBank.length ? state.end = true : null
        this.commit('selectCharacter')
    },
    selectCharacter(state, val) {
        state.selectedCharacter = state.characterBank[state.characterIndex - 1]
    },
    setCharacterName(state, val) {
        val === 'reset' ? state.selectedCharacterName = val : state.selectedCharacterName = state.selectedCharacter.name
    },
    setCharacters(state) {
        let getRandom = () => [...Array(5).keys()].map(i => i).sort(() => Math.random() - 0.5)
        let random = getRandom()
        random.forEach(i => state.characterBank = [...state.characterBank, state.data.characters[i]])
        this.commit('selectCharacter')
        // state.characterBank = state.data.characters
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
    handleAnswer(state, val) {
        if (val) {
            // correct
            state.correct = [...state.correct, state.character]
            state.gaData.value = 1
            state.entry.score++
        } else {
            // incorrect
            state.incorrect = [...state.incorrect, state.character]
            state.gaData.value = 0
        }
        state.gaData.character = state.characterBank[state.character - 1]
            // end / win / lose
        state.character === 10 && (state.end = true, this.commit('GA_RESULTSET'))
        state.entry.score > 9 ? state.win = true :
            state.entry.score > 7 ? state.mid = true : null
    },
    handleResponse(state, val) {
        state.response = val
    },
    handleProgress(state) {
        state.character++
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