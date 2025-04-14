export const state = () => ({
    audioOn: true,
    audioTracks: [
        { "name": "dummy", "fileName": "question_fail.mp3", "id": 1, "loop": false },
        { "name": "pop_sound", "fileName": "pops_sound.mp3", "id": 2, "loop": false },
        { "name": "button_click", "fileName": "button_click.mp3", "id": 3, "loop": false },
        { "name": "incorrect", "fileName": "question_fail.mp3", "id": 4, "loop": false },
        { "name": "correct", "fileName": "correct_answer.mp3", "id": 6, "loop": false },
        { "name": "button_light_up", "fileName": "button_light_up.mp3", "id": 7, "loop": false },
        { "name": "fly_in", "fileName": "swoosh.mp3", "id": 9, "loop": false },
        { "name": "square_wrong", "fileName": "wrong_answer.mp3", "id": 10, "loop": false },
        { "name": "square_right", "fileName": "bonus.mp3", "id": 11, "loop": false },
        { "name": "perfect_end_music", "fileName": "perfect_end_music.mp3", "id": 12, "loop": false },
        { "name": "high_end_music", "fileName": "high_end_music.mp3", "id": 13, "loop": false },
        { "name": "low_end_music", "fileName": "low_end_music.mp3", "id": 14, "loop": false },
        { "name": "music", "fileName": "music.mp3", "id": 15, "loop": false },
    ],
    audioId: '',
    audioMode: '',
    volume: 1
})

export const getters = {}
export const mutations = {
    setAudioId(state, payload) {
        state.audioId = payload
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