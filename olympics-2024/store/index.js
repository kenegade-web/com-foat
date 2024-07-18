import data from '@/content/index.yml'

export const state = () => ({
    data,
    view: 'parttwo',
    intro: false,
    response: false,
    howto: false,
    halftime: false,
    summary: false,
    animate: '',
    gamePart: 'action',
    score: 0,
    roundScore: 0,
    correct: 0,
    rows: [[3,5,7],[1,5,9]],
    //rows: [[1,5,9], [3,5,7]],
    throws: 3,
    bonus: 0,
    timeBonus: 10,
    timerInterval: null,
    gameStop: true,
    win: false,
    video: 1,
    vidProgress: 0,
    playVideo: false,
    buffered: false,
    watched: false,
    question: 1,
    questionBank: [],
    pastQuestions: [],
    answer: false,
    targets: {
        1: [], 2: [], 3: [],
        4: [], 5: [], 6: [],
        7: [], 8: [], 9: []
    },
    values: [5, 10, 15],
    colors: [0, 1],
    icons: [1, 2],
    currentScore: '',
    currentBonus: '',
    currentBoard: '',
    firstTime: true,
    freeze: false,
    restart: false,
    formResponse: '',
    leaderboard: [],
    showLeaderboard: false,
    token: '',
    axiosLink: 'https://games.renegadecommunications.com/game-api/public'
    // axiosLink: 'http://localhost:3000/'
})

export const getters = {
    introData: state => state.data.intro,
    howtoData: state => state.data.howto,
    formData: state => state.data.form,
    leaderboardData: state => state.leaderboard,
    resultData: state => state.data.results,
    questionData: state => state.questionBank[state.question - 1],
    videoId: state => state.data.videos[state.video],
}
export const mutations = {
    handleView(state) {
        switch (state.view) {
            case 'intro':
                if (state.intro) {
                    state.intro = false;
                    state.animate = 'title';
                    state.view = 'howto';
                } else {
                    state.intro = true;
                    state.animate = 'video';
                }
                break;
            case 'howto':
                state.view = state.howto ? 'parttwo' : 'partone';
                state.gamePart = state.howto ? 'action' : 'trivia';
                if (state.howto) {
                    state.howto = false;
                    state.response = false;
                }
                break
            case 'partone':
                if (state.howto) {
                    state.view = 'howto'
                } else {
                    state.view = 'parttwo',
                    state.response = false
                }
                state.summary = false
                break
            case 'parttwo':
                state.animate = state.question === 5 ? 'outro' : 'halftime'
                break
            case 'outro':
            case 'form':
                !state.restart
                ? ( state.view = 'form',
                    state.animate = 'form' )
                : (
                    state.intro = false,
                    state.response = false,
                    state.howto = false,
                    state.animate = '',
                    state.score = 0,
                    state.roundScore = 0,
                    state.correct = 0,
                    state.halftime = false,
                    state.rows = [[1,5,9], [3,5,7]],
                    state.throws = 3,
                    state.bonus = 0,
                    state.win = false,
                    state.question = 1,
                    state.questionBank = [],
                    state.answer = false,
                    state.targets = {
                        1: [], 2: [], 3: [],
                        4: [], 5: [], 6: [],
                        7: [], 8: [], 9: []
                    },
                    state.values = [5, 10, 15],
                    state.colors = [0, 1],
                    state.icons = [1, 2],
                    state.currentScore = '',
                    state.currentBonus = '',
                    state.currentBoard = '',
                    state.firstTime = true,
                    state.freeze = false,
                    state.formResponse = '',
                    state.leaderboard = [],
                    state.showLeaderboard = false,
                    state.token = '',
                    this.commit('setQuestions'),
                    state.view = 'partone',
                    state.restart = false
                )
                break
        }
    },
    showLeaderboard(state) {
        state.showLeaderboard = true
    },
    hideLeaderboard(state) {
        state.showLeaderboard = false
        state.view === 'form' && (state.animate = 'fixLeader')
    },

    handleDev(state) {
        state.view = 'form'
    },
    handleVideo(state) {
        state.video = state.video + 1
    },
    handlePlayVideo(state) {
        state.playVideo = true
    },
    handleBuffered(state, val) {
        state.buffered = val
    },
    setQuestions(state) {
        let old = state.pastQuestions
        const getRandom = () => [...Array(20).keys()].filter((n) => !old.includes(n)).map(i => i).sort(() => Math.random() - 0.5)
        let arr = []
        let random = getRandom()
        random.forEach(i => arr = [...arr, state.data.questions[i]])
        state.questionBank = [...arr.slice(0, 4)]
        state.pastQuestions.length >= 16 ? state.pastQuestions = [] : state.pastQuestions = [...state.pastQuestions, ...random.slice(0, 4)]
    },

    nextQuestion(state) {
        state.question++
        state.halftime && (state.halftime = false, state.animate = 'halftime')
        // state.question === 3 && (state.halftime = true)
    },

    handleAnswer(state, val) {
        val
            ? ( state.correct++,
                state.answer = true )
            : ( state.answer = false )
        state.question <= 1
            && ( state.howto = true )
    },

    handleNext(state) {
        state.question === 5
            ? state.view = 'outro'
            : state.question === 3
                ? state.halftime = true
                : state.view = 'partone'
        state.summary = false
    },

    handleHalftime(state) {
        state.halftime = false
        state.view = 'partone'
    },

    handleResponse(state, val) {
        state.response = val
    },

    handleProgress(state) {
        state.score <= 120
            ? state.win = true
            : state.win = false
    },

    setVidProgress(state, val) {
        state.vidProgress = val
    },

    setFirstTime(state) {
        state.firstTime = false
    },

    handleRestart(state) {
        state.restart = true
    },

    setFreeze(state, val) {
        state.freeze = val
    },

    handleFreeze(state, { val, time }) {
        state.freeze = val
        setTimeout(() => this.commit('setFreeze', !val), time)
    },
    handleGameStop(state, val) {
        state.gameStop = val       
    },
    setTimer(state) {
        state.timeBonus--
        if(state.timeBonus > 0 || !state.gameStop) {
            this.commit('handleTimerInterval')
        }
        // console.log(state.timeBonus)
    },
    handleTimerInterval(state) {
        if(state.timeBonus > 0 || !state.gameStop) {
            clearInterval(state.timerInterval)
        }
    },
    setScore(state, val) {
        state.score += val
    },

    setCurrent(state, val) {
        state.currentScore = [...val]
        state.currentScore.length === 3 || state.throws === 0
            && ( state.animate = 'summary',
                  state.summary = true,
                  state.score >= 120
                      ? state.win = true
                      : state.win = false )
        state.currentBoard = val
    },

    setRoundScore(state, val) {
        val === 'reset'
            ? state.roundScore = 0
            : state.roundScore += val
    },

    resetBonus(state) {
        state.throws -= 1
        state.bonus = 0
    },

    setThrows(state) {
        state.throws > 0 && state.throws--
    },

    resetThrows(state) {
        state.throws = 3
    },

    setBonus(state, val) {
        state.currentBoard = val
    },
    setTimeBonus(state, val) {
        state.timeBonus = val
    },

    setAnimate(state, val) {
        state.animate = val
    },

    setLeaderboard(state, payload) {
        state.leaderboard = payload
    },
    setToken(state, payload) {
        state.token = payload
    },
    handleFormResponse(state, val) {
        val === 'success' ?
            state.formResponse = state.data.form.formResponse :
            state.formResponse = 'Something went wrong.<br>Please try again.'
    }

}
export const actions = {
    goTimer({ commit }) {
        const handleTimer = ()=>{
            commit('setTimer')
        }
        const interval = setInterval(() => {
            // console.log(st.timeBonus)
            handleTimer()
            // (state.timeBonus && !state.gameStop) > 0 ? state.timeBonus-- : clearInterval(state.timerInterval)
        }, 1000);
        commit('handleTimerInterval', interval)
    },
    getLeaderboard({ commit, state }, payload) {
        this.$axios.get(state.axiosLink + '/biggame-leaderboard', payload)
            .then(res => {
                console.log(res.data)
                commit('setLeaderboard', res.data)
            }).catch(err => console.log(err))
    },
    postScore({ commit, state }, payload) {
        this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
            .then(() => {
                this.$axios.post(state.axiosLink + '/biggame-leaderboard', payload)
                    .then(res => {
                        console.log(res.data)
                        commit('handleFormResponse', 'success')
                        commit('setLeaderboard', res.data)
                    }).catch(err => {
                        console.log(err)
                        commit('handleFormResponse', 'fail')
                    })
            })
    }
}