import data from '@/content/index.yml'

export const state = () => ({
  data,
  view: 'intro',
  currentQuestion: 0,
  score: [0, 0, 0, 0, 0], // score = [Ash, Buster, Johnny, Nooshy, Rosita]
  isFade: Boolean,
  isFreeze: false,
})

export const getters = {
  intro: (state) => state.data.intro,
  questions: (state) => state.data.questions,
}

export const mutations = {
  handleView(state, val) {
    switch (val) {
      case 'question':
        state.view = val
        break
      case 'result':
        state.view = val
        break
    }
  },

  handleQuestion(state) {
    state.currentQuestion++
  },
  handleScore(state, val) {
    // val = [match, amount, match2, amount2]
    // if match2
    if (val[2]) {
      state.score[val[2] - 1] += val[3]
      state.score[val[0] - 1] += val[1]
    } else {
      // match array position - plus amount
      state.score[val[0] - 1] += val[1]
    }
  },
  handleFade(state, val) {
    state.isFade = val
  },
  handleFreeze(state, val) {
    state.isFreeze = val
  },
}

export const actions = {
  handleView: ({ commit }) => commit('handleView'),
  handleQuestion: ({ commit }) => commit('handleQuestion'),
  handleScore: ({ commit }) => commit('handleScore'),
  handleFade: ({ commit }) => commit('handleFade', val),
  handleFreeze: ({ commit }) => commit('handleFreeze', val),
}
