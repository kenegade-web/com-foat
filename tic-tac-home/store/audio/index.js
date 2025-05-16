export const state = () => ({
    audioOn: true,
    audioTracks: [
        { "name": "music", "fileName": "tictacmusic.mp3", "id": 1, "loop": true },
        { "name": "click", "fileName": "pop_sound.mp3", "id": 2, "loop": false },
        { "name": "questionUp", "fileName": "question_grow.mp3", "id": 3, "loop": false },
        { "name": "incorrect", "fileName": "wrong_answer.mp3", "id": 4, "loop": false },
        { "name": "correct", "fileName": "correct_answer.mp3", "id": 5, "loop": false },
        { "name": "icon_reveal", "fileName": "icon_reveal.mp3", "id": 6, "loop": false },
        { "name": "x_reveal", "fileName": "x_reveal.mp3", "id": 7, "loop": false },
        { "name": "o_reveal", "fileName": "o_reveal.mp3", "id": 8, "loop": false },
        { "name": "single_click", "fileName": "single_click.mp3", "id": 9, "loop": false },
        { "name": "round_win", "fileName": "round_win.mp3", "id": 10, "loop": false },
        { "name": "round_lose", "fileName": "round_lose.mp3", "id": 11, "loop": false },
        { "name": "game_win", "fileName": "end_win.mp3", "id": 12, "loop": false },
        { "name": "game_lose", "fileName": "end_lose.mp3", "id": 13, "loop": false },
    ],
    audioId: '',
    audioMode: '',
    volume: 1
})

export const getters = {}
export const mutations = {
    setAudioId(state, payload) {
        state.audioId = payload
        console.log('Audio ID set to:', payload)
    },
    toggleAudio(state) {
        state.audioOn = !state.audioOn
    },
    setAudioMode(state, payload) {
        state.audioMode = payload
    },
    setVolume(state, payload) {
        payload == 'volume-down' ? state.volume = 0.5 : state.volume = 1
    }
}
export const actions = {
    async handleAudio({ commit }, payload) {
        await commit('setAudioId', payload.audioId)
        if (payload.mode === 'volume-up' || payload.mode === 'volume-down') {
            await commit('setVolume', payload.mode)
        } else {
            await commit('setAudioMode', payload.mode)
        }
    }
}