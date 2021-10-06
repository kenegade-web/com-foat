import data from '@/content/questions.yaml'


export const state = () => ({
    questions: data,
    currentCategory: 'Mobile Plans',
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
        state.currentQuestion = state.questions[state.currentCategory][state.levels[state.currentLevel]][state.randomIndex]
        console.log(state.currentQuestion)
        state.currentLevel < 2 ? state.currentLevel++ : state.currentLevel = 0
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
        let questionSet = state.questions[state.currentCategory][state.levels[state.currentLevel]]
        console.log(questionSet)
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