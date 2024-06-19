// Simplify state into: state ++; score[x] += value_of_clicked

import { version } from "babel-core";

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
    gameState: 'intro',
    introOutroStage: 1,
    gaData: {
        event: 'PersonalityAnswer',
        category: 'Personality Question Answered',
        qid: '',
        response: '',
        value: 0,
    },
    gaResult: {
        event: "QuizEnd",
        quizId: "QuizEnd-Starz201201",
        result: "",
        value: 0
    }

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
    GA_UPDATE(state, payload) {
        state.gaData.qid = state.questionBank[state.gameVersion][state.currentQuestion].id
        state.gaData.response = state.questionBank[state.gameVersion][state.currentQuestion].answers[payload.value].copy
        this.dispatch('game/googlePush')
    },
    GA_PUSH(state) {
        if (state.gameState === 'game' && process.browser) {
            window.dataLayer.push(state.gaData)
        } else if (process.browser) {
            window.dataLayer.push(state.gaResult)
        }
    },
    GAME_START(state, commit) {
        state.playing = true
        this.dispatch('game/changeGameState', 'game')
        // xurealEX.gameEventStart()
    },

    GAME_END(state) {
        console.log("Game end")
        let highScore = Math.max(...state.score.map(result => result))
        state.result = state.resultOptions[state.gameVersion][state.score.indexOf(highScore)]
        this.dispatch('game/changeGameState', 'outro')
        state.introOutroStage = 5
        state.gaResult = {
            event: "QuizEnd",
            gameId: "QuizEnd-Starz201201-" + state.gameVersion,
            result: state.result.title,
            value: 1
        }
        this.dispatch('game/googlePush')
        // xurealEX.gameEventOver(100, 7, 7)
    },
    GAME_RESET(state) {
        state.currentQuestion = 0
        state.score = [0, 0, 0, 0, 0]
        setTimeout(() => {
            state.gameState = 'intro'

        }, 2000);
        state.introOutroStage = 1
        state.gameVersion = null
        state.result = null
        state.round = 1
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
        state.round >= state.questionBank[state.gameVersion].length ? this.dispatch('game/endGame') : this.dispatch('game/roundNew')
    },
    ROUND_NEW(state, commit) {
        state.round++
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
        console.log(payload)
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
    endGame({ commit }) {
        commit('GAME_END', commit)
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
    googlePush({ commit }) {
        commit("GA_PUSH")
    },
    nextFrame({ commit }) {
        commit('FRAME_NEXT', commit)
    },

    questionClick({ commit }, payload) {
        commit("SCORE_UPDATE", payload)
        commit("GA_UPDATE", payload)
        commit("ROUND_CHECK", commit)
    },

    questionNext({ commit }, payload) {
        commit('QUESTION_NEXT');
    },
    roundCheck({ commit }) {
        commit('ROUND_CHECK')
    },
    roundNew({ commit, state }) {
        setTimeout(() => {
            commit('SET_QUESTION', commit)
            commit('ROUND_NEW', commit)
        }, 100)
    },
    resetQuiz({ commit, state }) {
        commit('GAME_RESET', commit)
    },
    setFrameOffSet({ commit }, offset) {
        commit('ERROR_SET_FRAMETOP', offset)
    },
    updateURL({ state }) {
        history.pushState({ id: 'starz-quiz' }, "FOAT | Starz Quiz", document.location.origin + document.location.pathname + '?_pw=59dje%21r&name=starz_quiz_' + state.gameVersion)
    }
}