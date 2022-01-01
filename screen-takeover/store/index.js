import data from '@/content/data.yml'

export const state = () => ({
  data,
  questions: data.questions,
  answers: data.letterArray,
  categories: data.categories,
  view: 'start',
  currentCategory: '',
  categoryId: [
    'category-1',
    'category-2',
    'category-3',
    'category-4',
],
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
  randomIndex: 0,
  freeze: false,
})

export const getters = {
  category: (state) => {
    return state.categories[state.currentCategory[state.currentCategory.length - 1] - 1]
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
    //
    state.currentQuestion.options.length <= 2 ? state.truefalse = true : state.truefalse = false
},
handleAnswer(state) {
  state.currentScore += 30
  state.levelProgress < 3 ? state.levelProgress++ : (state.levelProgress = 0)
  state.correctQuestions++
  state.levelProgress === 3 && (state.fact = true)
},
handleProgress(state) {
  if (
      state.currentLevel === 3 &&
      state.levelProgress < 3 &&
      !state.categoryIncomplete.includes(
          state.categories.indexOf(state.currentCategory) + 1
      )
  ) {
      state.categoryIncomplete = [
          ...state.categoryIncomplete,
          state.categories.indexOf(state.currentCategory) + 1,
      ]
  } else if (
      state.currentLevel === 3 &&
      state.levelProgress === 3 &&
      !state.categoryComplete.includes(
          state.categories.indexOf(state.currentCategory) + 1
      )
  ) {
      state.categoryComplete = [
          ...state.categoryComplete,
          state.categories.indexOf(state.currentCategory) + 1,
      ]
  }
  state.levelProgress < 3 ? state.levelProgress++ : (state.levelProgress = 0)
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
      case 'next-category':
        state.currentCategory = `category-${state.currentCategory[state.currentCategory.length - 1 + 1]}`
        break
      case 'category-1':
        state.currentCategory = val
        this.commit('handleOrder')
        state.view = 'question'
        break
      case 'category-2':
        state.currentCategory = val
        this.commit('handleOrder')
        state.view = 'question'
        break
      case 'category-3':
        state.currentCategory = val
        this.commit('handleOrder')
        state.view = 'question'
        break
      case 'category-4':
        state.currentCategory = val
        this.commit('handleOrder')
        state.view = 'question'
        break
    }
  },
  handleFact(state, val) {
    state.fact = val
  },
  handleOrder(state) {
    state.order = state.currentCategory === 'category-1'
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
    state.currentCategory = `category-${state.order[state.order.indexOf(+state.currentCategory[state.currentCategory.length - 1]) + 1]}`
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
