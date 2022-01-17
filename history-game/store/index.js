import data from '@/content/data.yaml'

export const state = () => ({
    data,
    buttonText: 'GET STARTED',
    button2Text: '',
    questions: data.questions,
    view: 'start',
    currentCategory: 'category-2',
    categories: [
        'category-1',
        'category-2',
        'category-3',
    ],
    currentQuestion: {},
    currentLevel: 0,
    levelProgress: 0,
    currentScore: 0,
    timesUp: false,
    result: 'lose',
    randomIndex: 0,
    freeze: true,
    gameOver: false,
    showResponse: false,
    showModal: false,
    showResult: false,
    showOptions: false,
    responseEval: null,
    questionNumber: 0,
    questionBank: {},
    miles: 0,
    gaData: {
        event: 'HistoryAnswer',
        category: '',
        question: '',
        choice: '',
        value: 0,
    },
    gaResult: {
        event: "QuizEnd",
        quizId: "QuizEnd-History",
        result: "",
        value: 0
    }
})

export const getters = {
    categories: (state) => state.data.categories,
    results: (state) => state.questions.results,
}

export const mutations = {
    setData(state, payload) {
        state.data = payload
    },
    handleQuestion(state) {
        state.questionNumber++
            if (state.currentLevel < 3) {
                state.currentQuestion =
                    state.questionBank[state.currentCategory][
                        'questions'
                    ]
                    [state.randomIndex]
                state.questionBank[state.currentCategory][
                    'questions'
                ].splice(state.randomIndex, 1)
            } else {
                state.showResponse = false
            }
    },
    correctAnswer(state) {
        state.currentScore++
            state.responseEval = true
        state.showResponse = true
    },
    incorrectAnswer(state) {
        state.responseEval = false
        state.showResponse = true
    },
    handleProgress(state) {
        // state.levelProgress++
        console.log(state.currentLevel + ', ' + state.questionNumber)
        if (state.questionNumber > 9) {
            state.gameOver = true
            state.miles = state.currentScore * 30
            state.miles > 299 ? (state.result = 'win', state.miles = 300) : state.result = 'lose'
        } else if (state.questionNumber > 6) {
            state.currentLevel = 2
            state.currentCategory = state.categories[state.currentLevel]
        } else if (state.questionNumber > 3) {
            state.currentLevel = 1
            state.currentCategory = state.categories[state.currentLevel]
        } else {
            state.currentLevel = 0
            state.currentCategory = state.categories[state.currentLevel]
        }
    },
    handleResult(state, val) {
        state.result = val
    },
    toggleModal(state) {
        state.showModal = !state.showModal
    },
    toggleResponse(state) {
        state.showResponse = !state.showResponse
    },
    toggleOptions(state) {
        state.showOptions = !state.showOptions
        state.buttonText = 'NEXT'
    },
    toggleDrop(state) {
        state.timesUp = true
    },
    toggleTimesUp(state) {
        state.timesUp = false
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
                state.showResponse = false
                state.responseEval = null
                break
            case 'next-result':
                state.view = 'result'
                state.showResponse = false
                state.showResult = true
                xurealEX.gameEventOver(state.miles, state.currentScore, 10);
                break
            case 'category-1':
                state.view = 'question'
                state.currentCategory = state.categories[0]
                state.showResponse = false
                break
            case 'category-2':
                state.view = 'question'
                state.currentCategory = state.categories[1]
                break
            case 'category-3':
                state.view = 'question'
                state.currentCategory = state.categories[2]
                break
        }
    },
    randomizeIndex(state) {
        let questionSet = state.questionBank[state.currentCategory]['questions']
        state.randomIndex = Math.floor(Math.random() * questionSet.length)
    },
    setUpQuestions(state) {
        state.questionBank = JSON.parse(JSON.stringify(state.questions));
    },
    toggleFreeze(state) {
        state.freeze = !state.freeze
    },
    handleRestart(state) {
        state.view = 'questions'
        state.buttonText = "I'M READY"
        state.currentLevel = 0
        state.levelProgress = 0
        state.currentScore = 0
        state.currentCategory = 'category-1'
        state.gameOver = false
        state.result = 'lose'
        state.randomIndex = 0
        state.currentQuestion = {}
        state.freeze = true
        state.showResponse = false
        state.showModal = false
        state.showResult = false
        state.questionNumber = 0
        state.miles = 0
        state.questionBank = JSON.parse(JSON.stringify(state.questions));
        xurealEX.gameEventStart()
    },
    GA_DATAPUSH(state, payload) {
        state.gaData.category = 'History Quiz | ' + state.questions[state.currentCategory].title
        state.gaData.question = payload.question.slice(0, 40) + '...'
        state.gaData.choice = payload.choice
        state.gaData.value = payload.value
        window.dataLayer.push(state.gaData)
    },
}

export const actions = {
    handleView: ({ commit }, val) => commit('handleView', val),
    handleQuestion: ({ commit }) => {
        commit('handleProgress')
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
    handleRestart: ({ commit }) => commit('handeRestart'),
    handleButtonText: ({ commit }) => commit('handleButtonText', val),
    setUpQuestions: ({ commit }) => commit('setUpQuestions')
}