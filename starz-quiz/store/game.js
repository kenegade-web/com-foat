// Simplify state into: state ++; score[x] += value_of_clicked

export const state = () => ({
    currentQuestion: 0,
    score: [0,0,0,0,0],
    resultOptions: null,
    result: null,
    //May not need much else past this point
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
    quizTimer: null,
    timeDrain: null,
    round: 1,
    roundScore: 100,
    roundSuccess: false,
    usedPhotos: [],
    timeLeft: 60,
    timeLeftRound: 0,
    timeTotal: 60,
    totalDifferences: 3,
    xspot: {}
})

export const mutations = {
    SCORE_UPDATE(state, payload) {
        state.score[payload.value-1]++
    },
    FRAME_NEXT(state, commit) {
        state.introOutroStage++
            state.introOutroStage == 4 ? (this.dispatch('game/changeGameState', 'game'), setTimeout(() => { commit('FRAME_NEXT'), xurealEX.gameEventStart() })) : null
        state.introOutroStage == 6 ? this.dispatch('game/resetGame') : null
    },
    GAME_START(state, commit) {
        state.playing = true
        this.dispatch('game/changeGameState', 'playing')
        /*
        state.quizTimer = setInterval(() => {
            commit('GAME_TIMER')
        }, 1000);
        */
    },
    GAME_TIMER(state) {
        //state.timeLeft--
            state.timeLeft <= 0 ? (
                clearInterval(state.timeDrain),
                state.timeDrain = null,
                clearInterval(state.quizTimer),
                state.quizTimer = null,
                console.log('done')
            ) : null
    },
    GAME_END(state) {
        console.log("Game end")
        let highScore = Math.max(...state.score.map(result => result))
        state.result = state.resultOptions[state.score.indexOf(highScore)]
        // TODO: Add results copy/images to payload
        console.log(state.result)
        this.dispatch('game/changeGameState', 'outro')
        state.introOutroStage = 5
        xurealEX.gameEventOver(state.score, state.round, 3)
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
    SET_RESULTS(state, results){
        state.resultOptions = results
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
        state.questionBank[state.currentQuestion].hitspots[payload.id].found = true
        this.dispatch('game/roundCheck')
    },
    ROUND_CHECK(state) {    
        state.round > state.questionBank.length ? this.dispatch('game/gameEnd') :  this.dispatch('game/roundEnd')
    },
    ROUND_END(state) {
        clearInterval(state.quizTimer);
        state.timeLeftRound = state.timeLeft
        state.roundSuccess = state.timeLeftRound > 0 ? true : false
        setTimeout(() => {
            this.dispatch('game/changeGameState', 'roundEnd')
        }, 100);
    },
    ROUND_FAIL(state) {
        this.dispatch('game/changeGameState', 'roundEnd')
        state.roundSuccess = false
    },
    ROUND_NEW(state, commit) {
        this.dispatch('game/changeGameState', 'roundNew')

        state.round++
        // Check for game end?
            setTimeout(() => {
                this.dispatch('game/changeGameState', 'roundReady')
                commit('ROUND_RESET')
            }, 1500);
    },
    ROUND_RESET(state) {
        state.playing = false
        state.currentQuestion++
            state.differencesRemaining = [1, 2, 3, 4, 5]
        state.timeLeft = 60
    },
    SCORE_TIME_BONUS(state, commit) {
        let scoreIncrement = ((state.timeLeftRound / (state.timeTotal - 5)) * 25) / state.timeLeftRound
            // state.score.total += (state.timeLeft)
        state.timeLeft < 55 ? state.score.total += scoreIncrement : null
    },

    HINT_SHOW(state, payload) {
        state.questionBank[state.currentQuestion].hitspots[state.differencesRemaining[0]].found = true
        state.differencesRemaining.shift()
        state.hintsRemaining--
            state.keyIndex['hint' + payload.hintIndex]++
            state.hintsClicked[payload.hintIndex] = 1
        payload.commit('ROUND_CHECK')
    },
    ERROR_SET_X_SPOT(state, payload) {
        state.xspot = payload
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
    SET_PHOTOPOOL(state, questionData) {
        // REWORK TO RIP OUT OTHER STUFF
        state.photoPool = []
        state.photoPool = questionData
        setTimeout(() => {
            this.dispatch('game/setQuestions')
        }, 1000);
    },
    SET_LOADINGBANK(state, index) {
        state.loadingBank.push(state.loadingPool[index])
    },
    SET_QUESTIONBANK(state, index) {
        // Just set the payload
        state.questionBank.push(state.photoPool[index])
    },
    // Ask about the thought process behind this.
    SET_USED_PHOTOS(state, index) {
        state.usedPhotos.push(index)
        setTimeout(() => {
            state.usedPhotos.length == 5 ? null : this.dispatch('game/setQuestions')
        }, 100);
    }
}

export const actions = {

    getQuestions({ commit }, payload) {
        console.log( payload )
        commit('SET_PHOTOPOOL', payload.questionData)
        commit('SET_LOADINGPOOL', payload.loadingData)
        commit('SET_RESULTS', payload.results)
    },
    setQuestions({ commit, state }) {
        // TODO: Get rid of photoPool and bank
        let x = Math.floor(Math.random() * state.photoPool.length)
        state.usedPhotos.indexOf(x) >= 0 ?
            this.dispatch('game/setQuestions') : (commit('SET_QUESTIONBANK', x), commit('SET_LOADINGBANK', x), commit('SET_USED_PHOTOS', x))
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
        //commit("ROUND_END")
        /*
        state.round >= state.questionBank.length  ? commit('GAME_END', commit) :
            setTimeout(() => {
                commit('ROUND_NEW', commit)
            }, 1000)
        */
       if (state.round >= state.questionBank.length) {
        commit('GAME_END', commit)
       }else {
            setTimeout(() => {
                commit('ROUND_NEW', commit)
            }, 100)
       }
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