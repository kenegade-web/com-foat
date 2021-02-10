export const state = () => ({
    currentStage: 0
})

export const mutations = {
    increment(state) {
        state.currentStage++

    },
    SET_STAGE(state) {
        state.currentStage++
    }
}

export const actions = {
    setStage({ commit }) {
        commit('SET_STAGE')
    },
}