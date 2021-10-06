import questions from '@/content/questions.yaml'


export const state = () => ({
    questions: questions.questions,
    currentCategory: 'plan',
    currentQuestion: {},
    levels: ['easy', 'medium', 'hard'],
    currentLevel: 0,
    currentIndex: 1,
    randomIndex: 0
})

export const getters = {
    currentQuestion: (state) => state.currentQuestion
}

export const mutations = {
    handleQuestion(state) {
        //state.currentLevel++
        state.currentIndex = this.state.randomIndex
        state.currentQuestion = state.questions[state.currentCategory][state.levels[state.currentLevel]].questions[state.randomIndex]
        console.log(state.currentQuestion)
    },
    handleView(state, val) {
        switch (val) {
            case 'next-intro':
                state.showIntro = true
                break
        }
    },
    handleDelay(state) {
        state.delay = true
    },
    randomizeIndex(state) {
        // console.log(.$store.state.game.questions['plan']["easy"].questions.length)
        //console.log(state.levels[state.currentLevel])
        //console.log(state.questions[state.currentCategory][state.levels[state.currentLevel]].questions.length)
        let questionSet = state.questions[state.currentCategory][state.levels[state.currentLevel]].questions
        state.randomIndex = Math.floor(Math.random() * questionSet.length)

    }
}

export const actions = {
    randomizer: ({ commit }, val) => commit('randomizeIndex'),
    handleQuestion: ({ commit }, val) => {
        commit('randomizeIndex')
        commit('handleQuestion')
    },
    handleView: ({ commit }, val) => commit('handleView', val),
    handleDelay: ({ commit }) => commit('handleDelay'),
}
