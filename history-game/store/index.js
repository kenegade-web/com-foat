import data from '@/content/data.yaml'

export const state = () => ({
    data,
    buttonText: 'GET STARTED',
    questions: data.questions,
    view: 'start',
    currentCategory: '',
    categories: [
        'category-1',
        'category-2',
        'category-3',
    ],
    colors: ['#e64f00', '#e6004d', '#683eff', '#00bb5d', '#ffaa00'],
    currentQuestion: {},
    currentLevel: 0,
    currentScore: 0,
    levelProgress: 0,
    result: '',
    randomIndex: 0,
    freeze: false,
    showResponse: false,
    showInfo: false,
    playLights: false,
    showFlash: true,
    showResult: false,
    questionNumber: 1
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
                    'questions'
                ]
                [state.randomIndex]
            state.currentLevel++
        } else {
            state.currentLevel = 0
            state.showResponse = false
            state.levelProgress = 0
        }
    },
    handleAnswer(state) {
        state.currentLevel === 1 ?
            (state.currentScore += 5) :
            state.currentLevel === 2 ?
            (state.currentScore += 10) :
            state.currentLevel === 3 && state.levelProgress === 3 ?
            (state.currentScore += 25) :
            state.currentLevel === 3 ?
            (state.currentScore += 20) :
            (state.currentScore = state.currentScore)

        state.levelProgress < 3 ? state.levelProgress++ : (state.levelProgress = 0)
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
    handleButtonText(state, val) {
        state.buttonText = val
    },
    handleView(state, val) {
        switch (val) {
            case 'next-intro':
                state.view = 'intro'
                break
            case 'next-howto':
                state.view = 'how-to'
                break
            case 'next-categories':
                state.view = 'categories'
                state.showResponse = false
                state.currentLevel = 0
                break
            case 'next-questions':
                state.view = 'questions'
                state.currentCategory = state.categories[0]
                state.showResponse = false
                state.currentLevel = 0
                break
            case 'next-result':
                state.view = 'select'
                state.showResponse = false
                state.showResult = true
                break
            case 'category-1':
                state.view = 'question'
                state.currentCategory = state.categories[0]
                state.showResponse = false
                state.currentLevel = 0
                break
            case 'category-2':
                state.view = 'question'
                state.currentCategory = state.categories[1]
                state.currentLevel = 0
                break
            case 'category-3':
                state.view = 'question'
                state.currentCategory = state.categories[2]
                state.currentLevel = 0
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
            state.questions[state.currentCategory]['questions']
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
}

export const actions = {
    handleView: ({ commit }, val) => commit('handleView', val),
    handleQuestion: ({ commit }) => {
        commit('randomizeIndex')
        commit('handleQuestion')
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
    handleButtonText: ({ commit }) => commit('handleButtonText', val),
}