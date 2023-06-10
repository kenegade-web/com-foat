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
    complete: [null,0,0,0,0,0,0],
    current: '',
    round: 1,
    players: 1,
    carl: 0,
    matchRight: [0],
    firstMatch: 0,
    prevMatch: 0,
    wonMatch: false,
    pickRight: [0],
    firstPick: 0,
    prevPick: 0,
    wonPick: false,
    freeze: false,
    leaderboard: [],
    boardScroll: false,
    boardSize: {},
    modalSize: {},
    formResponse: '',
    showLeaderboard: false,
    showForm: true,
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
    axiosLink: 'http://127.0.0.1:8000',
    // axiosLink: 'https://game-api.xcentercentral.com'
    // axiosLink: 'https://games.renegadecommunications.com/game-api/public',
})

export const getters = {
    questionData: state => state.data.questions['round-'+state.round],
    tasks: state => state.data.tasks,
    introData: state => state.data.intro,
    selectData: state => state.data.select
}

export const mutations = {

    handleView(state) {
        window.scrollTo(0, 1)
        switch (state.view) {
            case 'intro':
                state.view = 'game'
                state.intro = 0
                break
            case 'game':
                state.intro = 0
                state.animate = 'dock'
                setTimeout(() => this.commit('handleTimer'), 1500)
                break
        }
    },

    handleCurrent(state, val) {
        state.modal = true
        state.current = val
        state.animate = 'modal'
    },

    handleModal(state) {
        state.modal = !state.modal
    },

    handleIntro(state) {
        state.intro++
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

    handlePick(state, val) {

        state.pickRight.includes(+val.currentTarget.dataset.pick) 
            ? (state.pickRight.splice(state.pickRight.indexOf(+val.currentTarget.dataset.pick), 1))
            : state.pickRight = [+val.currentTarget.dataset.pick, ...state.pickRight]

            state.pickRight.reduceRight((a, b) => a + b) === 15 && state.pickRight.length === 6 && (state.wonPick = true)


        // state.pickRight.sort() === all && (state.wonPick = true)
        // all.every(el => state.pickRight.sort().includes(el)) && all.length === state.pickRight.length && (state.wonPick = true)

        
        // state.firstPick === 0
        // ? (state.firstPick = +val.target.dataset.pick, state.prevPick = val.target)
        // : state.firstPick === +val.target.dataset.pick
        //     ? (state.pickRight = [+val.target.dataset.pick, ...state.pickRight],
        //         (state.firstPick = 0))
        //     : state.firstPick = 0

        //     const all = [0,1,2,3,4,5]
        //     all.every(el => state.pickRight.includes(el)) && (state.wonPick = true)
    },
// 

    handleEnd(state) {},
    handleRestart(state) {},
    handleResponse(state, val) {},
    handleAnimate(state, val) {
        state.animate = val
    },

    handleTimer(state) {
        this.commit('timerFirstGo')
        // state.entry.timeRaw = payload
    },
    stopTimer(state) {
        state.timeStopped = true
    },
    startTimer(state) {
        state.timeStopped = false
    },
    handlePlayers(state, val) {
        state.players = val
        console.log(val)
    },
    timerFirstGo(state) {
        state.timerGo = !state.timerGo, state.started = true
    },
    setQuestions(state) {
        let getRandom = () => [...Array(2).keys()].map(i => i).sort(() => Math.random() - 0.5)
        let arr1 = []
        let arr2 = []
        let arr3 = []
        let arr4 = []
        let arr5 = []
        let random = getRandom()
        random.forEach(i => arr1 = [...arr1, state.data.questions['category-1'][i]])
        random.forEach(i => arr2 = [...arr2, state.data.questions['category-2'][i]])
        random.forEach(i => arr3 = [...arr3, state.data.questions['category-4'][i]]) // flipped 3 / 4
        random.forEach(i => arr4 = [...arr4, state.data.questions['category-3'][i]])
        random.forEach(i => arr5 = [...arr5, state.data.questions['category-5'][i]])
        state.questionBank = [...arr1, ...arr2, ...arr3, ...arr4, ...arr5]
    },
    handleAnswer(state, val) {
        const check = (a, b) => b.every(n => a.includes(n))
        if (val) {
            // correct
            state.correct = [...state.correct, state.question]
            state.category === 1 && check(state.correct, [1, 2]) && (state.categoryCorrect = [...state.categoryCorrect, 1])
            state.category === 2 && check(state.correct, [3, 4]) && (state.categoryCorrect = [...state.categoryCorrect, 2])
            state.category === 3 && check(state.correct, [5, 6]) && (state.categoryCorrect = [...state.categoryCorrect, 3])
            state.category === 4 && check(state.correct, [7, 8]) && (state.categoryCorrect = [...state.categoryCorrect, 4])
            state.category === 5 && check(state.correct, [9, 10]) && (state.categoryCorrect = [...state.categoryCorrect, 5])

            state.gaData.value = 1
            state.entry.score++
        } else {
            // incorrect
            state.incorrect = [...state.incorrect, state.question]
            state.gaData.value = 0
        }
        state.gaData.category = state.data.categories[state.category]
        state.gaData.question = state.questionBank[state.question - 1]
            // end / win / lose
        let allQuestions = [...state.correct, ...state.incorrect]
        allQuestions.length === 10 && (state.end = true, this.commit('GA_RESULTSET'))
        state.correct.length === 10 && (state.win = true)

    },
    handleProgress(state) {
        if (state.question === 2 || state.question === 4 || state.question === 6 || state.question === 8) { state.category++ }
        state.question++
            state.response = false
        state.animate = 'move'
        setTimeout(() => {
            this.commit('handleTimer')
        }, 2750)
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
