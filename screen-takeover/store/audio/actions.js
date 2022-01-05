export default {
    async handleAudio({ commit }, payload) {
        await commit('setAudioId', payload.audioId)
        console.log('volume!')
        if (payload.mode === 'volume-up' || payload.mode === 'volume-down') {
            await commit('setVolume', payload.mode)
        } else {
            await commit('setAudioMode', payload.mode)
        }
    }
}