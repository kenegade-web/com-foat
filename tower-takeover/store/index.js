import data from '@/content/data.yaml'

export const state = () => ({
    data,
    questions: data.questions,
    view: 'start',
    currentCategory: '',
    categories: [
        'category-1',
        'category-2',
        'category-3',
        'category-4',
        'category-5',
    ],
    colors: ['#e64f00', '#e6004d', '#683eff', '#00bb5d', '#ffaa00'],
    currentQuestion: {},
    currentLevel: 0,
    currentScore: 0,
    correctQuestions: 0,
    levels: ['easy', 'medium', 'hard'],
    levelProgress: 0,
    categoryComplete: [],
    categoryIncomplete: [],
    result: '',
    randomIndex: 0,
    freeze: false,
    showResponse: false,
    showInfo: false,
    playLights: false,
    showFlash: true,
    showResult: false,
    gaData: {
        event: 'TowerAnswer',
        category: '',
        question: '',
        choice: '',
        value: 0,
        textvalue: ''
    },
    gaResult: {
        event: "QuizEnd",
        quizId: "QuizEnd-Tower",
        result: "",
        value: 0
    }
})

export const getters = {
    categories: (state) => state.data.categories,
    results: (state) => state.questions.results,
}

export const mutations = {
    handleQuestion(state) {
        if (state.currentLevel < 3) {
            state.currentQuestion =
                state.questions[state.currentCategory][
                    state.levels[state.currentLevel]
                ][state.randomIndex]
            state.currentLevel++
        } else {
            state.currentLevel = 0
            state.showResponse = false
            state.levelProgress = 0
        }
    },
    handleAnswer(state) {
        state.currentLevel === 1 ?
            (state.currentScore += 10) :
            state.currentLevel === 2 ?
            (state.currentScore += 20) :
            state.currentLevel === 3 && state.levelProgress === 3 ?
            (state.currentScore += 30) :
            state.currentLevel === 3 ?
            (state.currentScore += 30) :
            (state.currentScore = state.currentScore)
        state.levelProgress < 3 ? state.levelProgress++ : (state.levelProgress = 0)
        state.correctQuestions++
    },
    handleProgress(state) {
        if (
            state.currentLevel === 3 &&
            state.levelProgress < 3 &&
            !state.categoryIncomplete.includes(
                state.categories.indexOf(state.currentCategory) + 1
            )
        ) {
            state.categoryIncomplete = [
                ...state.categoryIncomplete,
                state.categories.indexOf(state.currentCategory) + 1,
            ]
        } else if (
            state.currentLevel === 3 &&
            state.levelProgress === 3 &&
            !state.categoryComplete.includes(
                state.categories.indexOf(state.currentCategory) + 1
            )
        ) {
            state.categoryComplete = [
                ...state.categoryComplete,
                state.categories.indexOf(state.currentCategory) + 1,
            ]
        }
        state.levelProgress < 3 ? state.levelProgress++ : (state.levelProgress = 0)
    },
    handleResult(state, val) {
        state.result = val
    },
    toggleResponse(state) {
        state.showResponse = !state.showResponse
    },
    toggleInfo(state) {
        state.showInfo = !state.showInfo
    },
    toggleLights(state) {
        state.playLights = !state.playLights
    },
    toggleFlash(state) {
        state.showFlash = !state.showFlash
    },
    handleView(state, val) {
        switch (val) {
            case 'next-intro':
                state.view = 'intro'
                break
            case 'next-howto':
                state.view = 'howto'
                break
            case 'next-select':
                // xurealEX.gameEventStart()
                state.view = 'select'
                state.showResponse = false
                state.currentLevel = 0
                state.levelProgress = 0
                break
            case 'next-category':
                state.view = 'select'
                state.showResponse = false
                state.currentLevel = 0
                state.levelProgress = 0
                break
            case 'next-result':
                state.view = 'select'
                state.showResponse = false
                state.showResult = true
                // xurealEX.gameEventOver(state.currentScore, state.correctQuestions, 15);
                break
            case 'category-1':
                state.view = 'question'
                state.currentCategory = state.categories[0]
                state.showResponse = false
                state.currentLevel = 0
                state.levelProgress = 0
                break
            case 'category-2':
                state.view = 'question'
                state.currentCategory = state.categories[1]
                state.currentLevel = 0
                state.levelProgress = 0
                break
            case 'category-3':
                state.view = 'question'
                state.currentCategory = state.categories[2]
                state.currentLevel = 0
                state.levelProgress = 0
                break
            case 'category-4':
                state.view = 'question'
                state.currentCategory = state.categories[3]
                state.currentLevel = 0
                state.levelProgress = 0
                break
            case 'category-5':
                state.view = 'question'
                state.currentCategory = state.categories[4]
                state.currentLevel = 0
                state.levelProgress = 0
                break
        }
    },
    randomizeIndex(state) {
        let questionSet =
            state.questions[state.currentCategory][state.levels[state.currentLevel]]
        state.randomIndex = Math.floor(Math.random() * questionSet.length)
    },
    toggleFreeze(state) {
        state.freeze = !state.freeze
    },
    handleRestart(state) {
        state.view = 'start'
        state.currentLevel = 0
        state.levelProgress = 0
        state.currentScore = 0
        state.currentCategory = ''
        state.categoryComplete = []
        state.categoryIncomplete = []
        state.result = ''
        state.randomIndex = 0
        state.currentQuestion = {}
        state.freeze = false
        state.showResponse = false
        state.showInfo = false
        state.playLights = true
        state.showFlash = true
        state.showResult = false
    },
    GA_DATASET(state, payload) {
        state.gaData.category = 'Tower-Mobile | ' + state.questions[state.currentCategory].title
        state.gaData.question = payload.question
        state.gaData.choice = payload.choice
        state.gaData.value = payload.value
        state.gaData.textvalue = payload.textvalue
            //window.dataLayer.push(state.gaData)
    },
    DATAPUSH(state) {
        window.dataLayer.push(state.gaData)
        // xurealEX.gameEventQuestion(state.gaData.question, state.gaData.choice, state.gaData.textvalue);
    }
}

export const actions = {
    handleView: ({ commit }, val) => commit('handleView', val),
    handleQuestion: ({ commit }) => {
        commit('randomizeIndex')
        commit('handleQuestion')
    },
    pushData: ({ commit }) => {
        commit('DATAPUSH')
    },
    handleAnswer: ({ commit }) => commit('handleAnswer'),
    handleProgress: ({ commit }) => commit('handleProgress'),
    handleResult: ({ commit }) => commit('handleResult', val),
    handleRestart: ({ commit }) => commit('handleRestart'),
    randomizer: ({ commit }) => commit('randomizeIndex'),
    toggleFreeze: ({ commit }) => commit('toggleFreeze'),
    toggleResponse: ({ commit }) => commit('toggleResponse'),
    toggleInfo: ({ commit }) => commit('toggleInfo'),
    toggleLights: ({ commit }) => commit('toggleLights'),
    toggleFlash: ({ commit }) => commit('toggleFlash'),
    handleRestart: ({ commit }) => commit('handeRestart'),
}
