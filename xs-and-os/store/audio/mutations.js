export default {
    setAudioId(state, payload) {
        state.audioId = payload
    },
    toggleAudio(state) {
        state.audioOn = !state.audioOn
    },
  setAudioMode(state, payload) {
        // console.log('setAudioMode', payload)
        state.audioMode = payload
    },
    setVolume(state, payload) {
        payload == 'volume-down' ? state.volume = .25 : state.volume = 1
    }
}
