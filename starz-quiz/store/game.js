// Simplify state into: state ++; score[x] += value_of_clicked

export const state = () => ({
    audioOn: true,
    audio: {
        'music': { 'name': 'music', 'file': 'Underscore_06.mp3', 'id': 1 },
        'reveal': { 'name': 'reveal', 'file': 'Reveal_07.mp3', 'id': 2 },
        'button': { 'name': 'button', 'file': 'Button_05.mp3', 'id': 3 },
    },
    currentQuestion: 0,
    score: [0, 0, 0, 0, 0],
    resultOptions: null,
    result: null,
    round: 1,
    //May not need much else past this point
    gameState: 'outro',
    introOutroStage: 1,
    questionBank: [],

    playing: false,
    results: {
        1: {
            questionId: '',
            timeLeft: 0
        },
        2: {
            questionId: '',
            timeLeft: 0
        },
        3: {
            questionId: '',
            timeLeft: 0
        },
    },
})

export const mutations = {
    SCORE_UPDATE(state, payload) {
        state.score[payload.value - 1]++
    },
    FRAME_NEXT(state, commit) {
        state.introOutroStage++
            state.introOutroStage == 4 ? (this.dispatch('game/changeGameState', 'game'), setTimeout(() => { commit('FRAME_NEXT') })) : null
        state.introOutroStage == 6 ? this.dispatch('game/resetGame') : null
    },
    GAME_START(state, commit) {
        state.playing = true
        this.dispatch('game/changeGameState', 'playing')
    },

    GAME_END(state) {
        console.log("Game end")
        let highScore = Math.max(...state.score.map(result => result))
        state.result = state.resultOptions[state.score.indexOf(highScore)]
            // TODO: Add results copy/images to payload
        console.log(state.result)
        this.dispatch('game/changeGameState', 'outro')
        state.introOutroStage = 5
            //xurealEX.gameEventOver(state.score, state.round, 3)
    },
    GAME_RESET(state, commit) {
        // Set score to 0 and start game over
        //window.location.reload()
        state.timeLeft = 60
        state.score.total = 0
        state.hintsRemaining = 3
        state.round = 1
        state.currentQuestion = 0
        state.differencesRemaining = [1, 2, 3, 4, 5]
        state.playing = false
        state.introOutroStage = 5,
            ///Reset the hints
            state.hintsClicked = [0, 0, 0],
            state.keyIndex = {
                hint1: 0,
                hint2: 5,
                hint3: 10,
            }
            ///Reset all the FOUND Hitspots
        for (var i = 0; i < state.questionBank.length; i++) {
            for (var j = 1; j < 6; j++) {
                state.questionBank[i].hitspots[j].found = false;
            }
        }

        state.usedPhotos = []
        state.questionBank = [],
            state.loadingBank = []

        this.dispatch('game/changeGameState', 'game')
        this.dispatch('game/setQuestions')

    },
    GAME_STATE(state, payload) {
        state.gameState = payload
    },
    SET_RESULTS(state, results) {
        state.resultOptions = results
    },
    SET_QUESTION(state) {
        state.currentQuestion++
    },
    RESULTS_UPDATE(state, payload) {
        state.differencesRemaining.splice(state.differencesRemaining.indexOf(payload.id), 1)
        state.questionBank[state.currentQuestion].hitspots[payload.id].found = true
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
        // Just set the payload
        state.questionBank = payload.questionData
    },
    SOUND_PLAY(state, payload) {
        state.audio[payload].play()
    }

}

export const actions = {

    getQuestions({ commit }, payload) {
        commit('SET_RESULTS', payload.results)
        commit('SET_QUESTIONBANK', payload)
    },
    setQuestions({ commit, state }) {
        // TODO: Get rid of photoPool and bank
        let x = Math.floor(Math.random() * state.photoPool.length)
        state.usedPhotos.indexOf(x) >= 0 ?
            this.dispatch('game/setQuestions') : (commit('SET_QUESTIONBANK', x), commit('SET_LOADINGBANK', x), commit('SET_USED_PHOTOS', x))
    },
    nextQuestion({ commit }) {
        commit('SET_QUESTION')
    },
    playSound({ commit }, payload) {
        commit('SOUND_PLAY')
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
        //commit('RESULTS_UPDATE', payload);
        commit("SCORE_UPDATE", payload)
        commit("ROUND_CHECK", commit)
            //commit('QUESTION_NEXT')
    },
    questionNext({ commit }, payload) {
        commit('QUESTION_NEXT');
    },
    roundCheck({ commit }) {
        commit('ROUND_CHECK')
    },
    roundEnd({ commit, state }) {
        if (state.round >= state.questionBank.length) {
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
}