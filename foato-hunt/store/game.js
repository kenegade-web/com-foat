export const state = () => ({
    currentPhoto: '102020-01',
    differencesFound: [1, 2, 3, 4, 5],
    error: false,
    frameTop: 0,
    gameState: 'game',
    hintsremaining: 3,
    photoBank: {
        '102020-01': {
            '1': {
                id: 1,
                found: false,
                label: 'cat',
                boundaries: {
                    w: '20%',
                    h: '13%',
                    t: '14%',
                    l: '49.4%',
                    z: '0',
                    shape: 'rectangle'
                }
            },
            '2': {
                id: 2,
                found: false,
                label: 'shirt',
                boundaries: {
                    w: '31%',
                    h: '40%',
                    t: '60%',
                    l: '.4%',
                    z: '0',
                    shape: 'square'
                }
            },
            '3': {
                id: 3,
                found: false,
                label: 'fruit',
                boundaries: {
                    w: '4%',
                    h: '8%',
                    t: '33%',
                    l: '93.4%',
                    z: '0',
                    shape: 'square'
                }
            },
            '4': {
                id: 4,
                found: false,
                label: 'card',
                boundaries: {
                    w: '12.5%',
                    h: '11%',
                    t: '77%',
                    l: '57.4%',
                    z: '0',
                    shape: 'rectangle'
                }
            },
            '5': {
                id: 5,
                found: false,
                label: 'chair',
                boundaries: {
                    w: '19.5%',
                    h: '9%',
                    t: '34%',
                    l: '26.4%',
                    z: '-8',
                    shape: 'rectangle'
                }
            }
        }
    },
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
    score: {
        total: 0
    },
    timeLeft: 60,
    totalTime: 60,
    totalDifferences: 3,
    xspot: {}
})

export const mutations = {
    COUNTDOWN(state) {
        state.timeLeft--
    },
    TIME_PENALTY(state) {
        state.timeLeft -= 5
    },

    START_GAME(state, commit) {
        state.playing = true
        state.quizTimer = setInterval(() => {
            commit('COUNTDOWN')
        }, 1000);
    },
    RESULTS_UPDATE(state, payload) {
        state.differencesFound.splice(state.differencesFound.indexOf(payload.id), 1)
        state.photoBank[state.currentPhoto][payload.id].found = true
    },
    ROUND_END(state) {
        state.score.total += (state.timeLeft)
    },
    ROUND_NEW(state) {
        state.round++
    },
    SHOW_HINT(state) {
        state.photoBank[state.currentPhoto][state.differencesFound[0]].found = true
        state.differencesFound.shift()
    },
    ERROR_SET_X_SPOT(state, payload) {
        state.xspot = payload
    },
    ERROR_SET_FRAMETOP(state, topVal) {
        state.frameTop = topVal
    },
    ERROR_SHOW(state, commit) {
        state.error = true
            // setTimeout(() => {
            //     commit('ERROR_HIDE')
            // }, 1500);
    },
    ERROR_HIDE(state) {
        state.error = false
    }
}

export const actions = {
    async startGame({ commit }) {
        commit('START_GAME', commit)
    },
    clickBad({ commit }, payload) {
        commit('ERROR_SET_X_SPOT', payload)
        commit('TIME_PENALTY')
        commit('ERROR_SHOW', commit)
    },
    photoClick({ commit }, payload) {
        commit('RESULTS_UPDATE', payload);
    },
    roundEnd({ commit }, timeLeft) {
        commit("ROUND_END")
        commit('ROUND_NEW', timeLeft);
    },
    timesUp({ commit }, timeLeft) {
        clearInterval(state.quizTimer);
        commit("ROUND_END")
        commit('ROUND_NEW', timeLeft);
    },
    stopTimer({ commit }) {
        commit('STOP_TIMER')
    },
    giveHint({ commit }) {
        commit('SHOW_HINT')
    },
}