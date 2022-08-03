import data from '@/content/index.yml'

export const state = () => ({
    data,
    view: 'intro',
    round: 1,
    question: 0,
    count: 15,
})

export const getters = {
    introData: state => state.data.intro,
    howtoData: state => state.data.howto,
    questionData: state => state.data.questions[`round-${state.round}`][state.question],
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
