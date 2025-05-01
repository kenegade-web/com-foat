import data from '@/content/challenge.yml'
import dummy from '@/content/dummy.yml'
export const state = () => ({
    data,
    dummy,
    responseHeaderData: data.responses,
    view: 'intro',
    gameLive: true,
    isYammer: false,
    howto: false,
    update:'',
    modal: false,
    response: false,
    animate: '',
    gamepiece: '',
    category: 1,
    question: 1,
    questionBank: [],
    correct: [],
    incorrect: [],
    categoryCorrect: [],
    end: false,
    win: false,
    result: '',
    freeze: false,
    started: false,
    timerGo: false,
    leaderboard: [],
    boardScroll: false,
    formResponse: '',
    showLeaderboard: false,
    showForm: true,
    time: '',
    timeraw: '',
  timeRestart: false,
    randomEmail: '',
    gaData: {
        event: 'QuestionAnswered',
        category: '',
        question: '',
        choice: '',
        value: 0,
    },
    gaStart: {
        event: "GameStart",
        gameId: "Mobile Challenger"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "Mobile Challenger",
        numCorrect: "",
        winLose: 0
    },
    entry: {
        event_id: 'mobile_challenge_event',
        display_name: '',
        email: '',
        score: 0,
        time: '',
        timeraw: ''
    },
    formTest: {
        event_id: 'mobile_challenge_event',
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
    questionData: state => state.questionBank[state.question - 1],
    category: state => state.data.categories[state.category],
    introData: state => state.data.intro,
    outroData: state => state.data.results,
    responseHeaderData: state => state.data.responses
}

export const mutations = {
    // handleEventId(state) {
    //   document.location.pathname.indexOf('yammer') > -1 ? (this.commit('handleGameLive', false), state.entry.event_id = 'mobile_mover_yammer', state.isYammer = true) : state.entry.event_id = 'mobile_mover_event'
  // },
  setRandomEmail(state) {
    state.randomEmail = `user${Math.floor(Math.random() * 10000)}@example.com`;
  },
    handleGameLive(state, payload) {
      state.gameLive = payload
    },
    setGamepiece(state, payload) {
      state.gamepiece = payload
      this.commit('handleView')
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

                state.modal = !state.modal
                state.end && (this.commit('handleAnimate', 'ender'), setTimeout(() => this.commit('handleEnd'), 2000))
                break
        }
    },
    handleEnd(state) {
      state.view = 'outro'
      console.log(`${state.result}_end_music`)
      this.dispatch('audio/handleAudio', { mode: 'stop', audioId: 'music' })
      setTimeout(() => {
        this.dispatch('audio/handleAudio', { mode: 'play', audioId: `${state.result}_end_music` })
        this.dispatch('postScore')
      },500)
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
                event_id: '',
                display_name: '',
                email: '',
                score: 0,
                time: '',
                timeraw: ''
            },
            state.timeRestart = false,
            this.commit('setQuestions')
            this.commit('handleEventId')
    },
    handleResponse(state, val) {
        window.scrollTo(0, 1)
        state.response = val
    },
    handleAnimate(state, val) {
        state.animate = val
    },

    handleTimer(state) {
        state.started ? (state.timerGo = !state.timerGo, state.timeRestart = true) : setTimeout(() => {
            this.commit('timerFirstGo')
        }, 3000);
        // state.entry.timeraw = payload
    },
    timerFirstGo(state) {
        state.timerGo = !state.timerGo, state.started = true
  },

    setQuestions(state) {
      // state.questionBank = state.data.questions.sort(() => 0.5 - Math.random())
      let category1 = state.data.questions['category-1'].map(i => i).sort(() => Math.random() - 0.5)
      let category2 = state.data.questions['category-2'].map(i => i).sort(() => Math.random() - 0.5)
      let category3 = state.data.questions['category-3'].map(i => i).sort(() => Math.random() - 0.5)
      let category4 = state.data.questions['category-4'].map(i => i).sort(() => Math.random() - 0.5)
      let category5 = state.data.questions['category-5'].map(i => i).sort(() => Math.random() - 0.5)
      console.table(category1[0].text)
        let getRandom = () => [...Array(3).keys()].map(i => i).sort(() => Math.random() - 0.5)
        let arr1 = []
        let arr2 = []
        let arr3 = []
        let arr4 = []
        let arr5 = []
        let random = getRandom().slice(0, 3)
        random.forEach(i => arr1 = [...arr1, category1[i]])
        random.forEach(i => arr2 = [...arr2, category2[i]])
        random.forEach(i => arr3 = [...arr3, category3[i]])
        random.forEach(i => arr4= [...arr4, category4[i]])
        random.forEach(i => arr5 = [...arr5, category5[i]])
        state.questionBank = [...arr1, ...arr2, ...arr3, ...arr4, ...arr5]
  },

    handleAnswer(state, val) {
        const check = (a, b) => b.every(n => a.includes(n))
        if (val) {
            // correct
            state.correct = [...state.correct, state.question]
            state.category === 1 && check(state.correct, [1, 2, 3]) && (state.categoryCorrect = [...state.categoryCorrect, 1])
            state.category === 2 && check(state.correct, [4, 5, 6]) && (state.categoryCorrect = [...state.categoryCorrect, 2])
            state.category === 3 && check(state.correct, [7, 8, 9]) && (state.categoryCorrect = [...state.categoryCorrect, 3])
            state.category === 4 && check(state.correct, [10, 11, 12]) && (state.categoryCorrect = [...state.categoryCorrect, 4])
            state.category === 5 && check(state.correct, [13, 14, 15]) && (state.categoryCorrect = [...state.categoryCorrect, 5])

            state.gaData.value = 1
            state.entry.score++
        } else {
            // incorrect
            state.incorrect = [...state.incorrect, state.question]
            state.gaData.value = 0
        }
        state.gaData.category = state.data.categories[state.category]
        state.gaData.question = state.questionBank[state.question - 1].text
        this.commit('GA_DATAPUSH')
            // end / win / lose
        let allQuestions = [...state.correct, ...state.incorrect]
        allQuestions.length === 15 && (state.end = true, this.commit('GA_RESULTSET'))
        // state.question === 15 && (state.end = true, this.commit('GA_RESULTSET'))
        state.result = state.correct.length === 15 ? 'perfect' : state.correct.length > 9 ?  'high' : 'low'

    },
    handleProgress(state) {
        if (state.question%3 == 0) { state.category++ }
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
        state.entry.timeraw = payload.timeraw
    },
    GA_DATAHANDLE(state, payload) {
        state.gaData.category = payload.category
        state.gaData.question = payload.question
        state.gaData.choice = payload.choice
        window.dataLayer.push(state.gaData)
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
      state.entry.email = state.randomEmail
        this.commit('handleView')
        state.showForm = false
    },
    handleForm(state, payload) {
        state.entry.display_name = payload.display_name
        state.entry.email = state.randomEmail
    },
    handleFormResponse(state, val) {
        val === 'success' ?
            state.formResponse = state.data.form.formResponse :
            state.formResponse = 'Something went wrong.<br>Please try again.'
    }
}
export const actions = {
    getLeaderboard({ commit, state }) {
      commit('setLeaderboard', state.dummy)
        // this.$axios.get(state.axiosLink + '/event-leaderboard/' + state.entry.event_id)
        //     .then(res => {
        //         console.log(res.data)
        //         commit('setLeaderboard', res.data)
        //     }).catch(err => console.log(err))
    },
    postScore({ commit, state }) {
        this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
            .then((response) => {
                this.$axios.post(state.axiosLink + '/event-leaderboard/' + state.entry.event_id, state.entry)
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


