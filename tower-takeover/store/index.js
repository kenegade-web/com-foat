import data from '@/content/data.yaml'

export const state = () => ({
  data,
  questions: data.questions,
  view: 'start',
  currentCategory: 'category-1',
  currentQuestion: {},
  levels: ['easy', 'medium', 'hard'],
  currentLevel: 0,
  currentIndex: 1,
  randomIndex: 0,
  freeze: false,
})

export const getters = {
  categories: (state) => state.data.categories,
  currentQuestion: (state) => state.currentQuestion,
}

export const mutations = {
  handleQuestion(state) {
    state.currentQuestion =
      state.questions[state.currentCategory][state.levels[state.currentLevel]][
        state.randomIndex
      ]
    console.log(state.currentQuestion)
    state.currentLevel < 2 ? state.currentLevel++ : (state.currentLevel = 0)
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
        state.view = 'select'
        break
      case 'category-1':
        state.view = 'question'
        console.log('one!')
        break
      case 'category-2':
        state.view = 'question'
        console.log('two!')
        break
      case 'category-3':
        state.view = 'question'
        console.log('three!')
        break
      case 'category-4':
        state.view = 'question'
        console.log('four!')
        break
      case 'category-5':
        state.view = 'question'
        console.log('five!')
        break
    }
  },
  randomizeIndex(state) {
    let questionSet =
      state.questions[state.currentCategory][state.levels[state.currentLevel]]
    state.randomIndex = Math.floor(Math.random() * questionSet.length)
  },
  handleFreeze(state) {
    state.freeze = !state.freeze
  },
}

export const actions = {
  handleView: ({ commit }, val) => commit('handleView', val),
  handleQuestion: ({ commit }) => {
    commit('randomizeIndex')
    commit('handleQuestion')
  },
  randomizer: ({ commit }) => commit('randomizeIndex'),
  handlefreeze: ({ commit }) => commit('handleFreeze'),
}
