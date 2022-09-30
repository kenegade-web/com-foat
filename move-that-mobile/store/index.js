import data from '@/content/index.yml'
export const state = () => ({
    data,
    msg: 'works!',
    view: 'test',
    category: 1,
    question: 1,
})

export const getters = {
    questionData: state => state.data.questions[`category-${state.category}`][state.question - 1]
}

export const mutations = {}
export const actions = {}
