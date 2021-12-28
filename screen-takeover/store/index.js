import data from '@/content/data.yml'

export const state = () => ({
  data,
  view: 'start',
  currentCategory: '',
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
        state.view = val
        break
      case 'howto':
        state.view = val
        break
      case 'select':
        state.view = val
        break
      case 'category-1':
        state.currentCategory = val
        state.view = 'question'
        break
      case 'category-2':
        state.currentCategory = val
        state.view = 'question'
        break
      case 'category-3':
        state.currentCategory = val
        state.view = 'question'
        break
      case 'category-4':
        state.currentCategory = val
        state.view = 'question'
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
