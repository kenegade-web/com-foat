export const state = () => ({
    currentPhoto: 0,
    differencesRemaining: [1, 2, 3, 4, 5],
    error: false,
    frameTop: 0,
    gameState: 'game',
    hintsremaining: 3,
    photoBank: {
        0: {
            'file': '102020-01',
            'copy': 'Xfinity Home Indoor / Outdoor Cameras have easy self-installation – customers can hook them up at their convenience.',
            'hitspots': {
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
        1: {
            'file': '102020-02',
            'copy': 'Our advanced motion sensors can detect the difference between a human intruder and man’s best friend.',
            'hitspots': {
                '1': {
                    id: 1,
                    found: false,
                    label: 'switch',
                    boundaries: {
                        w: '6%',
                        h: '9%',
                        t: '11%',
                        l: '28.4%',
                        z: '-9',
                        shape: 'square'
                    }
                },
                '2': {
                    id: 2,
                    found: false,
                    label: 'tail',
                    boundaries: {
                        w: '9%',
                        h: '19%',
                        t: '70%',
                        l: '29.4%',
                        z: '-14',
                        shape: 'square'
                    }
                },
                '3': {
                    id: 3,
                    found: false,
                    label: 'shield',
                    boundaries: {
                        w: '6%',
                        h: '9.4%',
                        t: '44%',
                        l: '89.4%',
                        z: '38',
                        shape: 'square'
                    }
                },
                '4': {
                    id: 4,
                    found: false,
                    label: 'cat',
                    boundaries: {
                        w: '4.8%',
                        h: '11%',
                        t: '0%',
                        l: '82%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '5': {
                    id: 5,
                    found: false,
                    label: 'outlet',
                    boundaries: {
                        w: '6.4%',
                        h: '8%',
                        t: '61.4%',
                        l: '4.1%',
                        z: '-109',
                        shape: 'square'
                    }
                }
            }
        },
        2: {
            'file': '102020-03',
            'copy': 'You can activate everything you need for bedtimes, wake-up and more with a single command.',
            'hitspots': {
                '1': {
                    id: 1,
                    found: false,
                    label: 'painting',
                    boundaries: {
                        w: '15%',
                        h: '8%',
                        t: '44%',
                        l: '51.4%',
                        z: '0',
                        shape: 'rectangle'
                    }
                },
                '2': {
                    id: 2,
                    found: false,
                    label: 'cushion',
                    boundaries: {
                        w: '20%',
                        h: '35%',
                        t: '70%',
                        l: '55%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '3': {
                    id: 3,
                    found: false,
                    label: 'watch',
                    boundaries: {
                        w: '5%',
                        h: '9%',
                        t: '55%',
                        l: '30%',
                        z: '0',
                        shape: 'square'
                    }
                },              
                '4': {
                    id: 4,
                    found: false,
                    label: 'lightbulb',
                    boundaries: {
                        w: '4.5%',
                        h: '10%',
                        t: '43%',
                        l: '36%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '5': {
                    id: 5,
                    found: false,
                    label: 'pants',
                    boundaries: {
                        w: '19.5%',
                        h: '40%',
                        t: '65%',
                        l: '12%',
                        z: '0',
                        shape: 'square'
                    }
                }
                
            }
        },
        3: {
            'file': '102020-04',
            'copy': 'Xfinity Home Indoor / Outdoor Cameras have easy self-installation – customers can hook them up at their convenience.',
            'hitspots': {
                '1': {
                    id: 1,
                    found: false,
                    label: 'handle',
                    boundaries: {
                        w: '5.5%',
                        h: '10%',
                        t: '46%',
                        l: '46.5%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '2': {
                    id: 2,
                    found: false,
                    label: 'flamingo',
                    boundaries: {
                        w: '8%',
                        h: '14%',
                        t: '58%',
                        l: '23%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '3': {
                    id: 3,
                    found: false,
                    label: 'shutters',
                    boundaries: {
                        w: '6%',
                        h: '32%',
                        t: '31.5%',
                        l: '92.4%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '4': {
                    id: 4,
                    found: false,
                    label: 'welcome-mat',
                    boundaries: {
                        w: '25%',
                        h: '11%',
                        t: '65%',
                        l: '40%',
                        z: '0',
                        shape: 'rectangle'
                    }
                },
                '5': {
                    id: 5,
                    found: false,
                    label: 'cat',
                    boundaries: {
                        w: '6%',
                        h: '5%',
                        t: '50%',
                        l: '55%',
                        z: '0',
                        shape: 'square'
                    }
                },
            }
        },
        4: {
            'file': '102020-05',
            'copy': 'You can set schedules for your thermostat based on your routine in the Xfinity Home app and save on your energy bill.',
            'hitspots': {
                '1': {
                    id: 1,
                    found: false,
                    label: 'candle',
                    boundaries: {
                        w: '10%',
                        h: '20%',
                        t: '60%',
                        l: '20%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '2': {
                    id: 2,
                    found: false,
                    label: 'book',
                    boundaries: {
                        w: '15%',
                        h: '20%',
                        t: '65%',
                        l: '-5%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '3': {
                    id: 3,
                    found: false,
                    label: 'lightswitch',
                    boundaries: {
                        w: '9%',
                        h: '18%',
                        t: '50%',
                        l: '55%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '4': {
                    id: 4,
                    found: false,
                    label: 'wallet',
                    boundaries: {
                        w: '12.5%',
                        h: '14%',
                        t: '80%',
                        l: '33%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '5': {
                    id: 5,
                    found: false,
                    label: 'picture',
                    boundaries: {
                        w: '19.5%',
                        h: '11%',
                        t: '32%',
                        l: '-5%',
                        z: '0',
                        shape: 'rectangle'
                    }
                }
            }
        },
        5: {
            'file': '102020-06',
            'copy': ' Did you forget to lock the door on your way out? Double check or lock remotely if you have to with the Xfinity Home app.',
            'hitspots': {
                '1': {
                    id: 1,
                    found: false,
                    label: 'basketball',
                    boundaries: {
                        w: '4%',
                        h: '8%',
                        t: '50%',
                        l: '22%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '2': {
                    id: 2,
                    found: false,
                    label: 'pants',
                    boundaries: {
                        w: '10%',
                        h: '25%',
                        t: '55%',
                        l: '38%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '3': {
                    id: 3,
                    found: false,
                    label: 'car',
                    boundaries: {
                        w: '35%',
                        h: '55%',
                        t: '20%',
                        l: '74%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '4': {
                    id: 4,
                    found: false,
                    label: 'bow',
                    boundaries: {
                        w: '4%',
                        h: '8%',
                        t: '25%',
                        l: '52%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '5': {
                    id: 5,
                    found: false,
                    label: 'trashcan',
                    boundaries: {
                        w: '7%',
                        h: '15%',
                        t: '38%',
                        l: '10%',
                        z: '0',
                        shape: 'square'
                    }
                }
            }
        },
        6: {
            'file': '102020-07',
            'copy': 'Xfinity Home Cameras let you see what’s happening live. You can check in from anywhere in real time!',
            'hitspots': {
                '1': {
                    id: 1,
                    found: false,
                    label: 'backpack',
                    boundaries: {
                        w: '15%',
                        h: '20%',
                        t: '79%',
                        l: '33%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '2': {
                    id: 2,
                    found: false,
                    label: 'window',
                    boundaries: {
                        w: '20%',
                        h: '65%',
                        t: '35%',
                        l: '.4%',
                        z: '4',
                        shape: 'square'
                    }
                },
                '3': {
                    id: 3,
                    found: false,
                    label: 'hairclip',
                    boundaries: {
                        w: '4%',
                        h: '8%',
                        t: '51%',
                        l: '52%',
                        z: '25',
                        shape: 'square'
                    }
                },
                '4': {
                    id: 4,
                    found: false,
                    label: 'hinge',
                    boundaries: {
                        w: '6%',
                        h: '11%',
                        t: '90%',
                        l: '24%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '5': {
                    id: 5,
                    found: false,
                    label: 'hinge-moved',
                    boundaries: {
                        w: '5%',
                        h: '9%',
                        t: '49%',
                        l: '24%',
                        z: '-2',
                        shape: 'square'
                    }
                }
            }
        },
        7: {
            'file': '102020-08',
            'copy': 'Xfinity Home security takes care of everything, giving you total peace of mind.',
            'hitspots': {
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
        7: {
            'file': '102020-08',
            'copy': 'Xfinity Home Cameras let you see what’s happening live. You can check in from anywhere in real time!',
            'hitspots': {
                '1': {
                    id: 1,
                    found: false,
                    label: 'lamp',
                    boundaries: {
                        w: '5%',
                        h: '7%',
                        t: '65%',
                        l: '38%',
                        z: '0',
                        shape: 'rectangle'
                    }
                },
                '2': {
                    id: 2,
                    found: false,
                    label: 'hedge-left',
                    boundaries: {
                        w: '10%',
                        h: '10%',
                        t: '80%',
                        l: '30%',
                        z: '-2',
                        shape: 'square'
                    }
                },
                '3': {
                    id: 3,
                    found: false,
                    label: 'person',
                    boundaries: {
                        w: '4%',
                        h: '12%',
                        t: '65%',
                        l: '59%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '4': {
                    id: 4,
                    found: false,
                    label: 'hedge-right',
                    boundaries: {
                        w: '10%',
                        h: '11%',
                        t: '79%',
                        l: '47.6%',
                        z: '0',
                        shape: 'square'
                    }
                },
                '5': {
                    id: 5,
                    found: false,
                    label: 'chimney',
                    boundaries: {
                        w: '5%',
                        h: '9%',
                        t: '37%',
                        l: '30.4%',
                        z: '-6',
                        shape: 'square'
                    }
                }
            }
        },
     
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
    // TESTING ROUNDS
    round: 1,
    roundScore: 100,
    roundSuccess: false,
    score: {
        total: 0
    },
    timeLeft: 60,
    timeLeftRound: 0,
    counter: 0,
    timeTotal: 60,
    totalDifferences: 3,
    xspot: {}
})

export const mutations = {
    START_GAME(state, commit) {
        state.playing = true
        state.gameState = 'playing'
        state.quizTimer = setInterval(() => {
            commit('GAMETIMER')
        }, 1000);
    },
    GAMETIMER(state) {
        state.timeLeft--
            state.timeLeft <= 0 ? (
                clearInterval(state.timeDrain),
                state.timeDrain = null,
                clearInterval(state.quizTimer),
                state.quizTimer = null,
                console.log('done')
            ) : null
    },
    TIMER_DRAIN(state, commit) {
        state.timeDrain = state.roundSuccess ? setInterval(() => {
            commit('GAMETIMER', commit)
            commit('SCORE_TIME_BONUS')
        }, 30) : null
    },
    TIME_PENALTY(state) {
        state.timeLeft -= 5
    },
    RESULTS_UPDATE(state, payload) {
        state.differencesRemaining.splice(state.differencesRemaining.indexOf(payload.id), 1)
        state.photoBank[state.currentPhoto].hitspots[payload.id].found = true
        console.log(state.photoBank[state.currentPhoto].hitspots[payload.id].label);
        console.log(state.photoBank[state.currentPhoto].hitspots[payload.id].boundaries);
        this.dispatch('game/roundCheck')
    },
    ROUND_CHECK(state) {
        console.log('clicked')
        state.differencesRemaining.length == 0 ? (this.dispatch('game/roundEnd')) : null
    },
    ROUND_END(state) {
        state.gameState = 'roundEnd'
        clearInterval(state.quizTimer);
        state.timeLeftRound = state.timeLeft
        state.roundSuccess = state.timeLeftRound > 0 ? true : false
    },

    ROUND_FAIL(state) {
        state.gameState = 'roundEnd'
    },

    ROUND_NEW(state, commit) {
        state.gameState = 'roundNew'
        state.round++
            setTimeout(() => {
                commit('ROUND_READY')
                commit('ROUND_RESET')
            }, 4000);
    },
    ROUND_RESET(state) {
        state.playing = false
        state.currentPhoto++
            state.differencesRemaining = [1, 2, 3, 4, 5]
        state.timeLeft = 60
    },
    ROUND_READY(state) {
        state.gameState = 'roundReady'
    },
    SCORE_UPDATE(state, commit) {
        console.log(state.timeLeft)
        state.score.total += 15
    },
    SCORE_TIME_BONUS(state, commit) {
        state.counter++
            let scoreIncrement = ((state.timeLeftRound / (state.timeTotal - 5)) * 25) / state.timeLeftRound
                // state.score.total += (state.timeLeft)
        state.timeLeft < 55 ? state.score.total += scoreIncrement : null
    },
    SHOW_HINT(state) {
        state.photoBank[state.currentPhoto][state.differencesRemaining[0]].found = true
        state.differencesRemaining.shift()
    },
    ERROR_SET_X_SPOT(state, payload) {
        state.xspot = payload
    },
    ERROR_SET_FRAMETOP(state, topVal) {
        state.frameTop = topVal
    },
    ERROR_SHOW(state, commit) {
        state.error = true
        setTimeout(() => {
            commit('ERROR_HIDE')
        }, 1500);
    },
    ERROR_HIDE(state) {
        state.error = false
    }
}

export const actions = {
    startGame({ commit }) {
        commit('START_GAME', commit)
    },
    clickBad({ commit }, payload) {
        commit('ERROR_SET_X_SPOT', payload)
        commit('TIME_PENALTY')
        commit('ERROR_SHOW', commit)
    },

    setFrameOffSet({ commit }, offset) {
        commit('ERROR_SET_FRAMETOP', offset)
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
    roundEnd({ commit }) {
        commit("ROUND_END")
        setTimeout(() => {
            console.log('drain it!')
            commit("TIMER_DRAIN", commit)
            commit('ROUND_NEW', commit)
        }, 3000); //commit("TIMER_DRAIN", commit)
    },
    timerZero({ commit }) {
        commit("ROUND_FAIL")
    },
    stopTimer({ commit }) {
        commit('STOP_TIMER')
    },
    giveHint({ commit }) {
        commit('SHOW_HINT')
    },
}