import data from '@/content/data.yaml'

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
  colors: ['#e64f00', '#e6004d', '#6138f5', '#008558', '#1f69ff'],
  currentQuestion: {},
  currentLevel: 0,
  currentScore: 0,
  levels: ['easy', 'medium', 'hard'],
  levelProgress: 0,
  categoryComplete: [],
  categoryIncomplete: [],
  randomIndex: 0,
  freeze: false,
  showResponse: false,
  showInfo: false,
})

export const getters = {
  categories: (state) => state.data.categories,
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
      state.showInfo = true
    }
    if (state.currentLevel === 3 && state.levelProgress === 2) {
      state.categoryComplete = [
        ...state.categoryComplete,
        state.categories.indexOf(state.currentCategory) + 1,
      ]
    } else if (state.currentLevel === 3 && state.levelProgress < 3) {
      state.categoryIncomplete = [
        ...state.categoryIncomplete,
        state.categories.indexOf(state.currentCategory) + 1,
      ]
    }

    // dev
    console.table({
      question: state.currentQuestion && state.currentQuestion.text,
      category: state.currentCategory,
      categoryComplete: state.categoryComplete + '',
      categoryIncomplete: state.categoryIncomplete + '',
      level: state.currentLevel,
      levelProgress: state.levelProgress,
      score: state.currentScore,
      showInfo: state.showInfo,
    })
  },
  handleAnswer(state) {
    state.currentLevel === 1
      ? (state.currentScore += 5)
      : state.currentLevel === 2
      ? (state.currentScore += 10)
      : state.currentLevel === 3 && state.levelProgress === 3
      ? (state.currentScore += 25)
      : state.currentLevel === 3
      ? (state.currentScore += 20)
      : (state.currentScore = state.currentScore)
    state.levelProgress < 3 ? state.levelProgress++ : (state.levelProgress = 0)
    state.levelProgress >= 3 && (state.showInfo = true)
    console.table({
      question: state.currentQuestion && state.currentQuestion.text,
      category: state.currentCategory,
      categoryComplete: state.categoryComplete + '',
      categoryIncomplete: state.categoryIncomplete + '',
      level: state.currentLevel,
      levelProgress: state.levelProgress,
      score: state.currentScore,
      showInfo: state.showInfo,
    })
  },
  toggleResponse(state) {
    state.showResponse = !state.showResponse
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
        state.showInfo = false
        state.showResponse = false
        break
      case 'category-1':
        state.view = 'question'
        state.currentCategory = state.categories[0]
        break
      case 'category-2':
        state.view = 'question'
        state.currentCategory = state.categories[1]
        break
      case 'category-3':
        state.view = 'question'
        state.currentCategory = state.categories[2]
        break
      case 'category-4':
        state.view = 'question'
        state.currentCategory = state.categories[3]
        break
      case 'category-5':
        state.view = 'question'
        state.currentCategory = state.categories[4]
        break
    }
  },
  randomizeIndex(state) {
    let questionSet =
      state.questions[state.currentCategory][state.levels[state.currentLevel]]
    state.randomIndex = Math.floor(Math.random() * questionSet.length)
  },
  toggleFreeze(state) {
    state.freeze = !state.freeze
  },
}

export const actions = {
  handleView: ({ commit }, val) => commit('handleView', val),
  handleQuestion: ({ commit }) => {
    commit('randomizeIndex')
    commit('handleQuestion')
  },
  handleAnswer: ({ commit }, val) => commit('handleAnswer', val),
  randomizer: ({ commit }) => commit('randomizeIndex'),
  toggleFreeze: ({ commit }) => commit('toggleFreeze'),
  toggleResponse: ({ commit }) => commit('toggleResponse'),
}
