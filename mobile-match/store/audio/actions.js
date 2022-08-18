export default {
    async handleAudio({ commit }, payload) {
        // console.log('mode:' + payload.mode + '; id: ' + payload.audioId)
        await commit('setAudioId', payload.audioId)
        if (payload.mode === 'volume-up' || payload.mode === 'volume-down') {
            // console.log('volume!')
            await commit('setVolume', payload.mode)
        } else {
            await commit('setAudioMode', payload.mode)
        }
    }
}
