export default {
    async handleAudio({ commit }, payload) {
        await commit('setAudioId', payload.audioId)
        await commit('setAudioMode', payload.mode)
    }
}