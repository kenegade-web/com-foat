import data from '@/content/index.yml'

export const state = () => ({
    data,
    view: 'intro',
    play: '',
    round: 1,
    question: 1,
    answer: false,
    complete: 0,
    correct: [],
    incorrect: [],
    current: false,
    active: false,
    result: false,
    counter: 25,
    pause: false,
    response: false,
    order: [0, 1, 2, 3],
    random: [],
    freeze: false,
    restart: '',
    gaData: {
        event: 'QuestionAnswered',
        category: '',
        question: '',
        choice: '',
        value: 0,
        textvalue: ''
    },
    gaStart: {
        event: "GameStart",
        gameId: "Mobile Match"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "Mobile Match",
        numCorrect: "",
        winLose: 0
    }
})

export const getters = {
    introData: state => state.data.intro,
    howtoData: state => state.data.howto,
    questionData: state => state.data.questions[state.random[state.question]],
    resultData: state => state.data.results,
}

export const mutations = {

    setView(state) {
        switch (state.view) {
            case 'intro':
                state.view = 'howto'
                break
            case 'howto':
                state.view = 'game'
                break
            case 'game':
                state.view = 'result'
                break
            case 'result':
                state.view = 'game'
                state.pause = true
                this.commit('setCounter', state.round === 3 ? 15 : state.round === 2 ? 20 : 25)
                break
            case 'outro':
                this.commit('setQuestions')
                state.view = 'game'
                state.play = ''
                state.round = 1
                state.question = 1
                state.answer = false
                state.complete = 0
                state.correct = []
                state.incorrect = []
                state.current = false
                state.result = false
                state.counter = 25
                state.pause = true
                state.response = false
                state.freeze = false
                state.restart = true
                break
        }
    },

    setCounter(state, val) {
        state.counter = val
    },

    startCounter(state, val) {
        // true = start, false = stop
        val ? state.counter-- : state.counter = state.counter
    },

    setResponse(state, val) {
        state.response = val
        val && this.commit('handleFreeze', { val: true, time: 2000 })
    },

    setPause(state, val) {
        state.pause = val
    },

    setActive(state, val) {
        state.active = val
    },

    timesUp(state) {
        state.incorrect = [...state.incorrect, state.question]
        state.answer = false
        this.dispatch('audio/handleAudio', {
                mode: 'play',
                audioId: 'question_fail',
            })
            // this.dispatch('audio/',('play', 'button_click')
    },

    setQuestions(state) {
        // randomize questions
        // let arr = [...Array(20).keys()].map(i => i + 1).sort(() => Math.random() - 0.5).slice(0,15)
        // state.random = [0, ...arr]
        // 3 from each round
        let arr1 = [...Array(5).keys()].map(i => i + 1).sort(() => Math.random() - 0.5).slice(0, 3)
        let arr2 = [...Array(5).keys()].map(i => (i + 6) + 1).sort(() => Math.random() - 0.5).slice(0, 3)
        let arr3 = [...Array(10).keys()].map(i => (i + 11) + 1).sort(() => Math.random() - 0.5).slice(0, 3)
        state.random = [0, ...arr1, ...arr2, ...arr3]
    },

    setQuestion(state) {
        state.question < 9 && state.question++
        state.complete = [...state.correct, ...state.incorrect].length
        state.play = 'next'
        state.pause = true
        state.response = false
        state.active = false
            // check round
        if (state.complete === 3) {
            state.view = 'result'
            state.result = 'round-1'
            state.round = 2
            state.current = false
            state.correct.length === 3 && (state.current = true)
        }
        if (state.complete === 6) {
            state.view = 'result'
            state.result = 'round-2'
            state.round = 3
            state.current = false
            state.correct.length === 6 && (state.current = true)
        }
        if (state.complete === 9) {
            state.view = 'outro'
            state.correct.length === 9 && (state.result = 'win')
            state.correct.length < 9 && (state.result = 'lose')
        }
        // set counter
        this.commit('setCounter', state.round === 3 ? 15 : state.round === 2 ? 20 : 25)
            // end of round

    },

    setOrder(state) {
        // randomize answer order
        let order = [1, 2, 3].sort(() => Math.random() - 0.5)
            // if different
        state.order !== [0, ...order] ?
            state.order = [0, ...order] :
            this.commit('setOrder') // smells
    },

    setPlay(state, val) {
        state.play = val
    },

    setAnswer(state, val) {
        state.play = 'icons'
        state.freeze = true
        state.active = true
        if (val) {
            // correct
            state.correct = [...state.correct, state.question]
            state.answer = true
            state.pause = true
                // play response
            setTimeout(() => this.commit('setPlay', 'remove'), 2000)
        } else if (state.counter > 3) {
            // state.pause = true
            // reset
            setTimeout(() => this.commit('setPlay', 'reset'), 2000)
            setTimeout(() => this.commit('setOrder'), 2500)

        } else {
            // incorrect
            state.incorrect = [...state.incorrect, state.question]
            state.answer = false
                // play response
            setTimeout(() => this.commit('setPlay', 'remove'), 2000)
        }
    },

    setFreeze(state, val) {
        state.freeze = val
    },

    handleFreeze(state, { val, time }) {
        state.freeze = val
        setTimeout(() => this.commit('setFreeze', !val), time)
    },

    GA_DATASET(state, payload) {
        state.gaData.category = 'Mobile Match | ' + 'Round ' + state.round
        state.gaData.question = payload.question
        state.gaData.choice = payload.choice
        state.gaData.value = payload.value
        state.gaData.textvalue = payload.textvalue
        window.dataLayer.push(state.gaData)
    },
    GA_DATAPUSH(state) {
        console.log(state.gaData)
        window.dataLayer.push(state.gaData)
            // xurealEX.gameEventQuestion(state.gaData.question, state.gaData.choice, state.gaData.textvalue);
    },
    GA_RESULTSET(state) {
        state.gaResult.numCorrect = state.currentScore
        state.currentScore > 8 ? state.gaResult.winLose = 1 : state.gaResult.winLose = 0
        state.gaResult.numCorrect = state.currentScore
    },
    GA_STARTENDDATAPUSH(state, val) {
        console.log('GA: ' + val)
        val == 'start' ? window.dataLayer.push(state.gaStart) : window.dataLayer.push(state.gaResult)
    }

}

export const actions = {
    startCounter: ({ commit, state }) => {
        setInterval(() => {
            state.counter === 0 || state.pause ?
                commit('startCounter', false) :
                commit('startCounter', true)
        }, 1000)
    },
    pushData: ({ commit }) => {
        commit('GA_DATAPUSH')
    },

}
