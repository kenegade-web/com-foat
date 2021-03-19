export const state = () => ({
    currentPhoto: 0,
    differencesRemaining: [1, 2, 3, 4, 5],
    error: false,
    frameTop: 0,
    gameState: 'outro',
    introOutroStage: 1,
    hintsRemaining: 3,
    hintsClicked: [0, 0, 0],
    keyIndex: {
        hint1: 0,
        hint2: 5,
        hint3: 10,
    },
    loadingPool: [],
    loadingBank: [],
    photoPool: [],
    photoBank: [],

    playing: false,
    results: {
        1: {
            photoId: '',
            timeLeft: 0
        },
        2: {
            photoId: '',
            timeLeft: 0
        },
        3: {
            photoId: '',
            timeLeft: 0
        },
    },
    quizTimer: null,
    timeDrain: null,
    round: 1,
    roundScore: 100,
    roundSuccess: false,
    score: {
        total: 0
    },
    usedPhotos: [],
    timeLeft: 60,
    timeLeftRound: 0,
    timeTotal: 60,
    totalDifferences: 3,
    xspot: {}
})

export const mutations = {
    FRAME_NEXT(state, commit) {
        state.introOutroStage++
            state.introOutroStage == 4 ? (this.dispatch('game/changeGameState', 'game'), setTimeout(() => { commit('FRAME_NEXT'), xurealEX.gameEventStart() })) : null
        state.introOutroStage == 6 ? this.dispatch('game/resetGame') : null
    },
    GAME_START(state, commit) {
        state.playing = true
        this.dispatch('game/changeGameState', 'playing')
        state.quizTimer = setInterval(() => {
            commit('GAME_TIMER')
        }, 1000);
    },
    GAME_TIMER(state) {
        state.timeLeft--
            state.timeLeft <= 0 ? (
                clearInterval(state.timeDrain),
                state.timeDrain = null,
                clearInterval(state.quizTimer),
                state.quizTimer = null,
                console.log('done')
            ) : null
    },
    GAME_END(state) {
        this.dispatch('game/changeGameState', 'outro')
        xurealEX.gameEventOver(state.score.total, state.round, 3);
        state.timeLeftRound = state.timeLeft
        state.roundSuccess = state.timeLeftRound > 0 ? true : false
    },
    GAME_RESET(state, commit) {
        //window.location.reload()
        state.timeLeft = 60
        state.score.total = 0
        state.hintsRemaining = 3
        state.round = 1
        state.currentPhoto = 0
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
        for (var i = 0; i < state.photoBank.length; i++) {
            for (var j = 1; j < 6; j++) {
                state.photoBank[i].hitspots[j].found = false;
            }
        }

        state.usedPhotos = []
        state.photoBank = [],
            state.loadingBank = []

        this.dispatch('game/changeGameState', 'game')
        this.dispatch('game/setPhotos')

    },
    GAME_STATE(state, payload) {
        state.gameState = payload
    },
    TIMER_DRAIN(state, commit) {
        state.timeDrain = state.roundSuccess ? setInterval(() => {
            commit('GAME_TIMER', commit)
            commit('SCORE_TIME_BONUS')
        }, 30) : null
    },
    TIME_PENALTY(state) {
        state.timeLeft -= 5
    },
    RESULTS_UPDATE(state, payload) {
        state.differencesRemaining.splice(state.differencesRemaining.indexOf(payload.id), 1)
        state.photoBank[state.currentPhoto].hitspots[payload.id].found = true
        this.dispatch('game/roundCheck')
    },
    ROUND_CHECK(state) {
        state.differencesRemaining.length == 0 ? (this.dispatch('game/roundEnd')) : null
    },
    ROUND_END(state) {
        clearInterval(state.quizTimer);
        state.timeLeftRound = state.timeLeft
        state.roundSuccess = state.timeLeftRound > 0 ? true : false
        setTimeout(() => {
            this.dispatch('game/changeGameState', 'roundEnd')
        }, 1000);
    },

    ROUND_FAIL(state) {
        this.dispatch('game/changeGameState', 'roundEnd')
        state.roundSuccess = false
    },
    ROUND_NEW(state, commit) {
        this.dispatch('game/changeGameState', 'roundNew')

        state.round++
            setTimeout(() => {
                this.dispatch('game/changeGameState', 'roundReady')
                commit('ROUND_RESET')
            }, 5000);
    },
    ROUND_RESET(state) {
        state.playing = false
        state.currentPhoto++
            state.differencesRemaining = [1, 2, 3, 4, 5]
        state.timeLeft = 60
    },

    SCORE_UPDATE(state, commit) {
        state.score.total += 15
    },
    SCORE_TIME_BONUS(state, commit) {
        let scoreIncrement = ((state.timeLeftRound / (state.timeTotal - 5)) * 25) / state.timeLeftRound
            // state.score.total += (state.timeLeft)
        state.timeLeft < 55 ? state.score.total += scoreIncrement : null
    },

    HINT_SHOW(state, payload) {
        state.photoBank[state.currentPhoto].hitspots[state.differencesRemaining[0]].found = true
        state.differencesRemaining.shift()
        state.hintsRemaining--
            state.keyIndex['hint' + payload.hintIndex]++
            state.hintsClicked[payload.hintIndex] = 1
        payload.commit('ROUND_CHECK')
    },
    ERROR_SET_X_SPOT(state, payload) {
        // console.log(payload.x)
        state.xspot.x = payload.x
        state.xspot.y = payload.y
    },
    ERROR_SET_FRAMETOP(state, topVal) {
        state.frameTop = topVal + 20
    },
    ERROR_SHOW(state, commit) {
        state.error = true
        setTimeout(() => {
            commit('ERROR_HIDE')
        }, 1500);
    },
    ERROR_HIDE(state) {
        state.error = false
    },
    SET_LOADINGPOOL(state, loadingData) {
        state.loadingPool = loadingData
    },
    SET_PHOTOPOOL(state, photoData) {
        state.photoPool = []
        state.photoPool = photoData
        setTimeout(() => {
            this.dispatch('game/setPhotos')
        }, 1000);
    },
    SET_LOADINGBANK(state, index) {
        state.loadingBank.push(state.loadingPool[index])
    },
    SET_PHOTOBANK(state, index) {
        state.photoBank.push(state.photoPool[index])
    },
    SET_USED_PHOTOS(state, index) {
        console.log('added' + index)
        state.usedPhotos.push(index)
        setTimeout(() => {
            state.usedPhotos.length == 3 ? null : this.dispatch('game/setPhotos')
        }, 100);
    }
}

export const actions = {

    getPhotos({ commit }, payload) {
        console.log('loadingData: ' + payload)
        commit('SET_PHOTOPOOL', payload.photoData)
        commit('SET_LOADINGPOOL', payload.loadingData)
    },
    setPhotos({ commit, state }) {
        let x = Math.floor(Math.random() * state.photoPool.length)
        state.usedPhotos.indexOf(x) >= 0 ?
            this.dispatch('game/setPhotos') : (commit('SET_PHOTOBANK', x), commit('SET_LOADINGBANK', x), commit('SET_USED_PHOTOS', x))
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
    clickBad({ commit }, payload) {
        commit('ERROR_SET_X_SPOT', payload)
        commit('TIME_PENALTY')
        commit('ERROR_SHOW', commit)
    },
    setGameReady({ commit }) {
        commit('SET_STATE_GAME')
    },
    nextFrame({ commit }) {
        commit('FRAME_NEXT', commit)
    },
    photoClick({ commit }, payload) {
        commit('RESULTS_UPDATE', payload);
        commit("SCORE_UPDATE", commit)
    },
    photoNext({ commit }, payload) {
        commit('PHOTO_NEXT');
    },
    roundCheck({ commit }) {
        commit('ROUND_CHECK')
    },
    roundEnd({ commit, state }) {
        commit("ROUND_END")
        setTimeout(() => {
            commit("TIMER_DRAIN", commit)
        }, 3000); //commit("TIMER_DRAIN", commit)
        state.round == 3 ? setTimeout(() => {
                commit('GAME_END', commit)
            }, 5000) :
            setTimeout(() => {
                commit('ROUND_NEW', commit)
            }, 3000)
    },
    setFrameOffSet({ commit }, offset) {
        commit('ERROR_SET_FRAMETOP', offset)
    },
    timerZero({ commit }) {
        commit("ROUND_FAIL")
        setTimeout(() => {
            commit('GAME_END', commit)
        }, 3000)
    },
    stopTimer({ commit }) {
        commit('STOP_TIMER')
    },
    giveHint({ commit, state }, hintIndex) {

        let payload = {
            hintIndex: hintIndex,
            commit: commit
        }
        state.hintsRemaining > 0 && state.gameState == 'playing' ? commit('HINT_SHOW', payload) : null
    },
}