import data from '@/content/index.yml'

export const state = () => ({
    data,
    view: 'intro',
    currentQuestion: 0,
    score: [0, 0, 0, 0, 0], // score = [Ash, Buster, Johnny, Nooshy, Rosita]
    randomOptions: [],
    highScore: 0,
    isFade: false,
    isFreeze: false,
    gaData: {
        event: 'Sing2Answer',
        category: 'Sing Question Answered',
        qid: '',
        response: '',
        value: 0,
    },
    gaResult: {
        event: "SingQuizEnd",
        category: 'Sing Personality Finish',
        gameId: "QuizEnd-Sing2",
        result: "",
        value: 0
    }
})

export const getters = {
    intro: (state) => state.data.intro,
    questions: (state) => state.data.questions,
    results: (state) => state.data.results,
}

export const mutations = {
    handleView(state, val) {
        switch (val) {
            case 'question':
                state.view = val
                break
            case 'result':
                state.view = val
                break
            case 'restart':
                state.view = 'intro'
                state.currentQuestion = 0
                state.score = [0, 0, 0, 0, 0]
                state.highScore = 0
                state.isFade = false
                state.isFreeze = false
                break
        }
    },
    GA_UPDATE(state, payload) {
        state.gaData.qid = state.data.question[state.currentQuestion].id
        state.gaData.response = state.data.question[state.currentQuestion].options[payload.value].copy
    },
    GA_PUSH(state) {
        if (state.view === 'question' && process.browser) {
            window.dataLayer.push(state.gaData)
        } else if (process.browser) {
            window.dataLayer.push(state.gaResult)
        }
    },
    UPDATE_RESULT(state) {
        state.gaResult = {
            event: "SingQuizEnd",
            quizId: "QuizEnd-Sing2",
            result: state.data.results[state.highScore].head.slice(state.data.results[state.highScore].head.indexOf("the") + 4, 100),
            value: 1
        }
    },
    handleQuestion(state) {
        state.currentQuestion++
    },
    handleScore(state, val) {
        // val = [match, amount, match2, amount2]
        // match array position + amount
        // if match2
        if (val[2]) {
            state.score[val[2] - 1] += val[3]
            state.score[val[0] - 1] += val[1]
        } else {
            state.score[val[0] - 1] += val[1]
        }
    },
    handleHighScore(state) {
        // set high score - array position of highest number
        state.highScore = state.score.indexOf(
            Math.max(...state.score.map((result) => result))
        )
    },
    handleScroll(state, val) {
        window.scrollTo({ top: val, behavior: 'smooth' })
    },
    handleFade(state, val) {
        state.isFade = val
    },
    preloadImages(state, val) {
        let dir =
            process.env.NODE_ENV === 'production' ? '/sing-quiz/game/img/' : 'img/'
        let imgs = []
        val.forEach((img) => (imgs = [...imgs, `${dir}${img}`]))
        imgs.forEach((path) => (new Image().src = path))
    },
    handleRandomOptions(state) {
        let arr = [...Array(5).keys()].slice(1)
        state.randomOptions = arr.sort(() => Math.random() - 0.5)
    },
    handleFreeze(state, val) {
        state.isFreeze = val
    },

}

export const actions = {
    handleView: ({ commit }) => commit('handleView'),
    handleQuestion: ({ commit }) => commit('handleQuestion'),
    handleScore: ({ commit }) => commit('handleScore'),
    handleScroll: ({ commit }) => commit('handleScroll'),
    handleFade: ({ commit }) => commit('handleFade', val),
    handleRandomOptions: ({ commit }) => commit('handleRandomOptions'),
    handleFreeze: ({ commit }) => commit('handleFreeze', val),
}
