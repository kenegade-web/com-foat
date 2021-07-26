export default {
    setAudioId(state, payload) {
        state.audioId = payload
    },
    toggleAudio(state) {
        state.audioOn = !state.audioOn
    },
    setAudioMode(state, payload) {
        console.log(payload)
        state.audioMode = payload
    }
}