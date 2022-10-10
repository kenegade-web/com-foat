import data from '@/content/index.yml'
export const state = () => ({
    data,
    view: 'intro',
    howto: false,
    modal: false,
    category: 1,
    question: 1,
})

export const getters = {
    questionData: state => state.data.questions[`category-${state.category}`][state.question - 1],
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
        }}

}
export const actions = {}
