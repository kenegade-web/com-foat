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
    correct: [],
    incorrect: [],
})

export const getters = {
    questionData: state => state.data.questions[`category-${state.category}`][state.question - 1],
    category: state => state.data.categories[state.category],
    introData: state => state.data.howto
}

export const mutations = {
    handleView(state) {
        switch (state.view) {
            case 'intro':
                state.howto
                ? state.view = 'game'
                : state.howto = true
                break
            case 'game':
                state.modal = !state.modal
                break
    }},
    handleResponse(state, val) {
        state.response = val
    },
    handleAnimate(state, val) {
        state.animate = val
    },
    handleAnswer(state, val) {
        if (val) {
            // correct
            state.correct = [...state.correct, state.question]
            // play response
            // setTimeout(() => this.commit('setPlay', 'remove'), 2000)
        } else {
            // incorrect
            state.incorrect = [...state.incorrect, state.question]
            // play response
        }
    },
    handleProgress(state, val) {
        state.question++
        state.response = false
        state.animate = 'move'
    }


}
export const actions = {}
