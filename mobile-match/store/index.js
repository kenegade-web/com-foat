import data from '@/content/index.yml'

export const state = () => ({
    data,
    view: 'intro',
    round: 1,
    question: 7,
    correct: [],
    incorrect: [],
    count: 30,
    order: [1,2,3],
})

export const getters = {
    introData: state => state.data.intro,
    howtoData: state => state.data.howto,
    questionData: state => state.data.questions[state.question],
}

export const mutations = {

  setView(state) {
    switch (state.view) {
      case 'intro':
        state.view = 'howto'
        break
      case 'howto':
        state.view = 'game'
        break
    }
  }, 

  setCount(state, val) {
    state.count = val
  },

  startCount(state) {
    state.count--
  },

  setOrder(state) {
    let order = [1,2,3].sort(() => Math.random() - 0.5)
    state.order = [0, ...order]
  },

  setAnswer(state, val) {
    // if val exists, answer is correct
    // esle if still time
    // reset order
    // else if time is up
    // answer is wrong
    if(val) {
      state.correct = [...state.correct, state.question]
      // next question
    } else if(state.count > 0) {
      this.commit('setOrder')
    } else {
      state.incorrect = [...state.incorrect, state.question]
      // next question
    }
  }

}

export const actions = {
    startCounter: ({ commit, state }) => {
        commit('setCount', 15)
        setInterval(() => {
            state.count === 0
                ? commit('setCount', 0)
                : commit('startCount')
        }, 1000)
    },

}
