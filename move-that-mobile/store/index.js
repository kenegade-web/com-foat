import data from '@/content/index.yml'
export const state = () => ({
    data,
    view: 'intro',
    howto: false,
    modal: false,
    response: false,
    animate: '',
    category: 1,
    question: 1,
    questionBank: [],
    correct: [],
    incorrect: [],
    categoryCorrect: [],
    win: false,
    freeze: false
})

export const getters = {
    questionData: state => state.questionBank[state.question - 1],
    category: state => state.data.categories[state.category],
    introData: state => state.data.intro,
    outroData: state => state.data.results
}

export const mutations = {
    handleView(state) {

        switch (state.view) {
            case 'intro':
                state.howto ?
                    state.view = 'game' :
                    state.howto = true
                break
            case 'game':
                state.modal = !state.modal
                break
        }
    },
    handleResponse(state, val) {
        state.response = val
    },
    handleAnimate(state, val) {
        state.animate = val
    },
    setQuestions(state) {
        let getRandom = () => [...Array(6).keys()].map(i => i).sort(() => Math.random() - 0.5).slice(0, 3)
        let arr1 = []
        let arr2 = []
        let arr3 = []
        let arr4 = []
        let arr5 = []
        let random = getRandom()
        random.forEach(i => arr1 = [...arr1, state.data.questions['category-1'][i]])
        random.forEach(i => arr2 = [...arr2, state.data.questions['category-2'][i]])
        random.forEach(i => arr3 = [...arr3, state.data.questions['category-3'][i]])
        random.forEach(i => arr4 = [...arr4, state.data.questions['category-4'][i]])
        random.forEach(i => arr5 = [...arr5, state.data.questions['category-5'][i]])
        state.questionBank = [...arr1, ...arr2, ...arr3, ...arr4, ...arr5]
    },
    handleAnswer(state, val) {
        if (val) {
            // correct
            state.correct = [...state.correct, state.question]
            state.category === 1 && state.correct.length === 3 && (state.categoryCorrect = [...state.categoryCorrect, 1])
            state.category === 2 && state.correct.length === 6 && (state.categoryCorrect = [...state.categoryCorrect, 2])
            state.category === 3 && state.correct.length === 9 && (state.categoryCorrect = [...state.categoryCorrect, 3])
            state.category === 4 && state.correct.length === 12 && (state.categoryCorrect = [...state.categoryCorrect, 4])
<<<<<<< HEAD

        } else {
            // incorrect
            state.incorrect = [...state.incorrect, state.question]
=======
                // play response
                // setTimeout(() => this.commit('setPlay', 'remove'), 2000)
        } else {
            // incorrect
            state.incorrect = [...state.incorrect, state.question]
                // play response
>>>>>>> 138b398be5cb4c21fe940d1b25700deda15d6cee
        }
            // end / win / lose
        let allQuestions = [...state.correct, ...state.incorrect]
        allQuestions.length === 15 && (state.view = 'outro')
        state.correct.length === 15 && (state.win = true)

    },
    handleProgress(state) {
        if (state.question === 3 || state.question === 6 || state.question === 9 || state.question === 12) { state.category++ }
        state.question++
            state.response = false
        state.animate = 'move'
    },
    setFreeze(state, val) {
        state.freeze = val
    },
    handleFreeze(state, { val, time }) {
        state.freeze = val
        setTimeout(() => this.commit('setFreeze', !val), time)
    },


}
export const actions = {}