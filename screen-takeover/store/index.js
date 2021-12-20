import data from '@/content/data.yml'

export const state = () => ({
  data,
  view: 'start',
  currentCategory: 'category-1',
  categories: data.categories,
  answers: data.letterArray,
  freeze: true,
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
