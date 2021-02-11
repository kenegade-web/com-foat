export default {
    async playAudio({ commit }, payload) {
        await commit('setAudio', payload)
    }
}