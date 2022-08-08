import data from '@/content/index.yml'

export const state = () => ({ 
    data,
    view: 'intro',
    play: '',
    round: 1,
    question: 1,
    correct: [],
    incorrect: [],
    result: '',
    counter: 30,
    pause: false,
    response: false,
    order: [0,1,2,3],
    random: [],
})

export const getters = {
    introData: state => state.data.intro,
    howtoData: state => state.data.howto,
    questionData: state => state.data.questions[state.random[state.question]],
    resultData: state => state.data.results[result],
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

  setCounter(state, val) {
    state.counter = val
  },

  startCounter(state, val) {
    // true = start, false = stop
    val ? state.counter-- : state.counter = state.counter
  },

  setResponse(state, val) {
    state.response = val
  },

  setPause(state, val) {
    state.pause = val
  },

  setQuestions(state) {
    // randomize questions
    let arr = [...Array(20).keys()].map(i => i + 1).sort(() => Math.random() - 0.5).slice(0,15)
    state.random = [0, ...arr] // exclude zero
  },

  setOrder(state) {
    // randomize answer order
    let order = [1,2,3].sort(() => Math.random() - 0.5)
    state.order = [0, ...order] // exclude zero
  },

  setPlay(state, val) {
    state.play = val
  },

  setAnswer(state, val) {
    state.play = 'icons'
    if(val) {
      // correct
      state.correct = [...state.correct, state.question]
      state.pause = true
      // play response
      setTimeout(() => this.commit('setPlay', 'remove'), 2000)
    } else if(state.counter > 0) {
      state.pause = true
      // reset
      setTimeout(() => this.commit('setPlay', 'reset'), 2000)
      setTimeout(() => this.commit('setOrder'), 3000)
      setTimeout(() => this.commit('setPause', false), 5000)
      

    } else {
      // incorrect
      state.incorrect = [...state.incorrect, state.question]
      // play response
      setTimeout(() => this.commit('setPlay', 'remove'), 2000)
    }
  }

}

export const actions = {
    startCounter: ({ commit, state }) => {
        setInterval(() => {
            state.counter === 0 || state.pause
                ? commit('startCounter', false)
                : commit('startCounter', true)
        }, 1000)
    },

}
