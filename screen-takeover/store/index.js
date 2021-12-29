import data from '@/content/data.yml'

export const state = () => ({
  data,
  questions: data.questions,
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
  currentLevel: 0,
  currentScore: 0,
  correctQuestions: 0,
  levels: ['easy', 'medium', 'hard'],
  levelProgress: 0,
  categoryComplete: [],
  categoryIncomplete: [],
  randomIndex: 0,
  answers: data.letterArray,
  freeze: false,
})

export const getters = {
  category: (state) => {
    return state.data.categories[state.currentCategory[state.currentCategory.length - 1] - 1]
  },
  answers: (state) => state.data.letterArray,
}

export const mutations = {
  handleQuestion(state) {
    if (state.currentLevel < 3) {
        state.currentQuestion =
            state.questions[state.currentCategory][
                state.levels[state.currentLevel]
            ][state.randomIndex]
        state.currentLevel++
    } else {
        state.currentLevel = 0
        state.showResponse = false
        state.levelProgress = 0
    }
},
handleAnswer(state) {
  state.currentScore += 30
  state.levelProgress < 3 ? state.levelProgress++ : (state.levelProgress = 0)
  state.correctQuestions++
},
randomizeIndex(state) {
  let questionSet =
      state.questions[state.currentCategory][state.levels[state.currentLevel]]
  state.randomIndex = Math.floor(Math.random() * questionSet.length)
},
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
  handleRestart(state) {},
  handleFreeze(state, val) {
    state.freeze = val
  },
}

export const actions = {
  handleQuestion: ({ commit }) => {
    commit('randomizeIndex')
    commit('handleQuestion')
},
}
