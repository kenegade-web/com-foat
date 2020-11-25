// Simplify state into: state ++; score[x] += value_of_clicked

export const state = () => ({
    audioOn: true,
    audioPlay: '',
    audioStop: '',
    gameVersion: 'power',
    audio: {
        'power': {
            'music': { 'name': 'music', 'file': 'powermusic.mp3', 'id': 1, 'loop': true },
            'reveal': { 'name': 'reveal', 'file': 'Reveal_07.mp3', 'id': 2, 'loop': false },
            'button': { 'name': 'button', 'file': 'Button_05.mp3', 'id': 3, 'loop': false },
        },
        'americangods': {
            'music': { 'name': 'music', 'file': 'americangodsmusic.mp3', 'id': 1, 'loop': true },
            'reveal': { 'name': 'reveal', 'file': 'Reveal_07.mp3', 'id': 2, 'loop': false },
            'button': { 'name': 'button', 'file': 'Button_05.mp3', 'id': 3, 'loop': false },
        },

    },
    currentQuestion: 0,
    score: [0, 0, 0, 0, 0],
    resultOptions: null,
    result: null,
    round: 1,
    gameState: 'outro',
    introOutroStage: 1,
    //May not need much else past this point

})

export const mutations = {
    AUDIO_PLAY(state, payload) {
        state.audioOn ? state.audioPlay = payload : null
        setTimeout(() => {
            this.dispatch('game/audioClear')
        }, 1000);
    },
    AUDIO_CLEAR(state) {
        state.audioPlay = ''
        state.audioStop = ''
    },
    AUDIO_ON(state) {
        state.audioOn = true
        this.dispatch('game/audioPlay', 'music')
        setTimeout(() => {
            this.dispatch('game/audioClear')
        }, 1000);
    },
    AUDIO_OFF(state) {
        state.audioStop = 'music'
        state.audioOn = false
        setTimeout(() => {
            this.dispatch('game/audioClear')
        }, 1000);
    },
    AUDIO_STOP(state, payload) {
        state.audioStop = payload
        setTimeout(() => {
            this.dispatch('game/audioClear')
        }, 1000);
    },
    SCORE_UPDATE(state, payload) {
        state.score[payload.value - 1]++
    },
    FRAME_NEXT(state, commit, payload) {
        state.introOutroStage++
    },
    GAME_START(state, commit) {
        state.playing = true
        this.dispatch('game/changeGameState', 'playing')
    },

    GAME_END(state) {
        console.log("Game end")
        let highScore = Math.max(...state.score.map(result => result))
        state.result = state.resultOptions[state.gameVersion][state.score.indexOf(highScore)]
            // TODO: Add results copy/images to payload
        console.log(state.result)
        this.dispatch('game/changeGameState', 'outro')
        state.introOutroStage = 5
        xurealEX.gameEventOver(state.score, state.round, 3)
    },
    GAME_RESET(state, commit) {
        window.location.reload()

    },
    GAME_STATE(state, payload) {
        state.gameState = payload
    },
    GAME_VERSION(state, payload) {
        state.gameVersion = payload
        this.dispatch('game/updateURL')
    },
    SET_RESULTS(state, results) {
        state.resultOptions = results
    },
    SET_QUESTION(state) {
        state.currentQuestion++
    },
    RESULTS_UPDATE(state, payload) {
        this.dispatch('game/roundCheck')
    },
    ROUND_CHECK(state) {
        state.round > state.questionBank.length ? this.dispatch('game/gameEnd') : this.dispatch('game/roundEnd')
    },
    ROUND_NEW(state, commit) {
        this.dispatch('game/changeGameState', 'roundNew')

        state.round++
            // Check for game end?
            setTimeout(() => {
                this.dispatch('game/nextQuestion')
                this.dispatch('game/changeGameState', 'roundReady')
                    // commit('ROUND_RESET')
            }, 400);
    },
    ROUND_RESET(state) {},
    SET_QUESTIONBANK(state, payload) {
        state.questionBank = payload.questionData
    },
    SOUND_PLAY(state, payload) {
        state.audio[payload].play()
    }

}

export const actions = {
    audioOn({ commit }) {
        commit('AUDIO_ON')
    },
    audioPlay({ commit }, payload) {
        commit('AUDIO_PLAY', payload)
    },
    audioClear({ commit }) {
        commit('AUDIO_CLEAR')
    },
    audioOff({ commit }) {
        commit('AUDIO_OFF')
    },
    audioStop({ commit }, payload) {
        commit('AUDIO_STOP', payload)
    },
    getQuestions({ commit }, payload) {
        commit('SET_RESULTS', payload.results)
        commit('SET_QUESTIONBANK', payload)
    },
    setQuestions({ commit, state }) {

    },
    nextQuestion({ commit }) {
        commit('SET_QUESTION')
    },
    playSound({ commit }, payload) {
        commit('SOUND_PLAY')
    },
    gameVersion({ commit }, payload) {
        commit('GAME_VERSION', payload)
    },
    startGame({ commit }) {
        commit('GAME_START', commit)
    },
    resetGame({ commit }) {
        commit('GAME_RESET', commit)
    },
    changeGameState({ commit }, payload) {
        commit('GAME_STATE', payload)
    },

    nextFrame({ commit }) {
        commit('FRAME_NEXT', commit)
    },

    questionClick({ commit }, payload) {
        commit("SCORE_UPDATE", payload)
        commit("ROUND_CHECK", commit)
    },
    questionNext({ commit }, payload) {
        commit('QUESTION_NEXT');
    },
    roundCheck({ commit }) {
        commit('ROUND_CHECK')
    },
    roundEnd({ commit, state }) {
        if (state.round >= state.questionBank[state.gameVersion].length) {
            commit('GAME_END', commit)
        } else {
            setTimeout(() => {
                commit('ROUND_NEW', commit)
            }, 100)
        }
    },
    setFrameOffSet({ commit }, offset) {
        commit('ERROR_SET_FRAMETOP', offset)
    },
    updateURL({ state }) {
        history.pushState({ id: 'starz-quiz' }, "FOAT | Starz Quiz", document.location.origin + document.location.pathname + '?_pw=59dje%21r&name=starz_quiz_' + state.gameVersion)
    }
}