import data from '@/content/data.yml'

export const state = () => ({
  data,
  questions: data.questions,
  answers: data.letterArray,
  categories: data.categories,
  view: 'start',
  currentCategory: '',
  categoryId: ['category-1', 'category-2', 'category-3', 'category-4'],
  colors: ['#ffaa00', '#00bb5d', '#e64f00', '#1f69ff'],
  currentQuestion: {},
  currentLevel: 0,
  currentScore: 0,
  order: [1, 2, 3, 4, 5, 6],
  correctQuestions: 0,
  levels: ['easy', 'medium', 'hard'],
  levelProgress: 0,
  categoryComplete: [],
  categoryIncomplete: [],
  truefalse: false,
  fact: false,
  win: false,
  randomIndex: 0,
  freeze: true,
})

export const getters = {
  category: (state) => {
    return state.categories[
      state.currentCategory[state.currentCategory.length - 1] - 1
    ]
  },
  colorOrder: (state) => {
    let arr = []
    state.order.slice(0,4).forEach((n) => arr.push(state.colors[n - 1]))
    return arr
  }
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
      state.levelProgress = 0
    }
    // add truefalse class for question layout
    state.currentQuestion.options.length <= 2
      ? (state.truefalse = true)
      : (state.truefalse = false)
  },
  handleCorrect(state) {
    // handleAnswer only called if correct
    state.currentScore += 20
    state.levelProgress < 3 ? state.levelProgress++ : (state.levelProgress = 0)
    state.correctQuestions++
    // bonus
    state.levelProgress === 3 &&
      state.correctQuestions === 3 &&
      (state.currentScore += 15)
  },
  handleProgress(state) {
    // if last question in category & not all correct & category has not been completed
    if (
      state.currentLevel === 3 &&
      state.levelProgress < 3 &&
      !state.categoryIncomplete.includes(
        state.categoryId.indexOf(state.currentCategory) + 1
      )
    ) {
      // add to incomplete
      state.categoryIncomplete = [
        ...state.categoryIncomplete,
        state.categoryId.indexOf(state.currentCategory) + 1,
      ]
    }
    // if last question in category & all correct & category has not been completed
    else if (
      state.currentLevel === 3 &&
      state.levelProgress === 3 &&
      !state.categoryComplete.includes(
        state.categoryId.indexOf(state.currentCategory) + 1
      )
    ) {
      // add to complete
      state.categoryComplete = [
        ...state.categoryComplete,
        state.categoryId.indexOf(state.currentCategory) + 1,
      ]
    }
    // if all categories complete
    if (
      [...state.categoryComplete, ...state.categoryIncomplete].length === 4 &&
      state.categoryComplete.length() === 4
    ) {
      state.win = true
    }
    // if all categories incomplete
    if (
      [...state.categoryComplete, ...state.categoryIncomplete].length === 4 &&
      state.categoryComplete.length() !== 4
    ) {
    }
    // reset level progress
    state.levelProgress < 3 ? state.levelProgress++ : (state.levelProgress = 0)
  },
  handleOrder(state) {
    state.order =
      state.currentCategory === 'category-1'
        ? [1, 2, 3, 4, 5, 6]
        : state.currentCategory === 'category-2'
        ? [2, 3, 4, 1, 5, 6]
        : state.currentCategory === 'category-3'
        ? [3, 4, 1, 2, 5, 6]
        : state.currentCategory === 'category-4'
        ? [4, 1, 2, 3, 5, 6]
        : [1, 2, 3, 4, 5, 6]
  },
  handleNext(state) {
    // current order [ find index of current category in current order ( last letter of current category string converted to number ) ]
    state.currentCategory = `category-${
      state.order[
        state.order.indexOf(
          +state.currentCategory[state.currentCategory.length - 1]
        ) + 1
      ]
    }`
    // reset level
    state.currentLevel = 0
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
      case 'select':
        state.view = val
        break
      case 'category-1':
      case 'category-2':
      case 'category-3':
      case 'category-4':
        state.currentCategory = val
        state.view = 'question'
        break
    }
  },
  handleFact(state, val) {
    state.fact = val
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
