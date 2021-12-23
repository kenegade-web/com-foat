import data from '@/content/data.yml'

export const state = () => ({
  data,
  view: 'start',
  currentCategory: 'category-1',
  categories: [
    'category-1',
    'category-2',
    'category-3',
    'category-4',
    'category-5',
  ],
  colors: ['#ffaa00', '#00bb5d', '#e64f00', '#1f69ff'],
  currentQuestion: {},
  answers: data.letterArray,
  freeze: false,
})

export const getters = {
  categories: (state) => state.data.categories,
  answers: (state) => state.data.letterArray,
}

export const mutations = {
  handleQuestion(state) {},
  handleAnswer(state) {},
  handleProgress(state) {},
  handleResult(state, val) {},
  handleView(state, val) {
    switch (val) {
      case 'intro':
        state.view = 'intro'
        break
      case 'howto':
        state.view = 'howto'
        break
      case 'select':
        state.view = 'select'
        break
    }
  },
  randomizeIndex(state) {
    // let questionSet =
    //     state.questions[state.currentCategory][state.levels[state.currentLevel]]
    // state.randomIndex = Math.floor(Math.random() * questionSet.length)
  },
  handleRestart(state) {},
  handleFreeze(state, val) {
    state.freeze = val
  },
}

export const actions = {}
