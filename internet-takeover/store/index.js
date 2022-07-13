import data from '@/content/data.yml'

export const state = () => ({
    data,
    questions: data.questions,
    answers: data.letterArray,
    categories: data.categories,
    results: data.results,
    view: 'start',
    play: '',
    currentCategory: '',
    categoryId: ['category-1', 'category-2', 'category-3', 'category-4'],
    colors: ['#ffaa00', '#00bb5d', '#e64f00', '#1f69ff'],
    currentQuestion: {},
    currentLevel: 0,
    currentScore: 10,
    order: [1, 2, 3, 4, 5, 6],
    correctQuestions: 0,
    totalCorrect: 0,
    levels: ['easy', 'medium', 'hard'],
    levelProgress: 0,
    categoryComplete: [1,2,3],
    categoryIncomplete: [],
    mapStatus: [
        [
            [],
            [],
            [],
            [],
            []
        ],
        [
            [],
            [],
            [],
            [],
            []
        ]
    ],
    video: false,
    nextQuestion: false,
    fact: false,
    nextCategory: false,
    lastCategory: false,
    ending: false,
    win: false,
    restart: false,
    randomIndex: 0,
    freeze: true,
    gaData: {
        event: 'ScreenAnswer',
        category: '',
        question: '',
        choice: '',
        value: 0,
        textvalue: ''
    },
    gaStart: {
        event: "GameStart",
        gameId: "Internet Takeover"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "Internet Takeover",
        numCorrect: "",
        winLose: 0
    }
})

export const getters = {
    category: (state) => {
        return state.categories[
            state.currentCategory[state.currentCategory.length - 1] - 1
        ]
    },
    colorOrder: (state) => {
        let arr = []
        state.order.slice(0, 4).forEach((n) => arr.push(state.colors[n - 1]))
        return arr
    },
    complete: (state) => {
        return [...state.categoryComplete, ...state.categoryIncomplete]
    }
}

export const mutations = {
    handleQuestion(state) {
        if (state.currentLevel < 3) {
            state.currentQuestion =
                state.questions[state.currentCategory][
                    state.levels[state.currentLevel]
                ][state.randomIndex]
            state.currentLevel++
        } else {
            state.currentLevel = 0
            state.levelProgress = 0
        }
    },
    handleAnswer(state) {
        // handleAnswer only called if correct
        state.currentScore += 1
        state.levelProgress < 3 ? state.levelProgress++ : (state.levelProgress = 0)
        state.correctQuestions++
            state.totalCorrect++
            // bonus
            state.levelProgress === 3 &&
            state.correctQuestions === 3 ?
            (state.currentScore += 0, state.correctQuestions = 0) : null
    },
    handleProgress(state) {
        // if last question in category & not all correct & not in completed array
        if (
            state.currentLevel === 3 &&
            state.levelProgress < 3 &&
            !state.categoryIncomplete.includes(
                state.categoryId.indexOf(state.currentCategory) + 1
            )
        ) {
            // add to incomplete
            state.categoryIncomplete = [
                ...state.categoryIncomplete,
                state.categoryId.indexOf(state.currentCategory) + 1,
            ]
        }
        // if last question in category & all correct & not in completed array
        else if (
            state.currentLevel === 3 &&
            state.levelProgress === 3 &&
            !state.categoryComplete.includes(
                state.categoryId.indexOf(state.currentCategory) + 1
            )
        ) {
            // add to complete
            state.categoryComplete = [
                ...state.categoryComplete,
                state.categoryId.indexOf(state.currentCategory) + 1,
            ]
        }
        // reset level progress
        state.levelProgress < 3 ? state.levelProgress++ : (state.levelProgress = 0)
    },
    handleOrder(state) {
        state.order =
            state.currentCategory === 'category-1' ? [1, 2, 3, 4, 5, 6] :
            state.currentCategory === 'category-2' ? [2, 3, 4, 1, 5, 6] :
            state.currentCategory === 'category-3' ? [3, 4, 1, 2, 5, 6] :
            state.currentCategory === 'category-4' ? [4, 1, 2, 3, 5, 6] : [1, 2, 3, 4, 5, 6]
    },
    handleNext(state) {
        // current order [ find index of current category in current order ( last letter of current category string converted to number ) ]
        state.currentCategory = `category-${
      state.order[
        state.order.indexOf(
          +state.currentCategory[state.currentCategory.length - 1]
        ) + 1
      ]
    }`
            // reset level
        state.currentLevel = 0
    },
    handleNextQuestion(state, val) {
        state.nextQuestion = val
    },
    randomizeIndex(state) {
        let questionSet =
            state.questions[state.currentCategory][state.levels[state.currentLevel]]
        state.randomIndex = Math.floor(Math.random() * questionSet.length)
    },
    handleNextCategory(state, val) {
        state.nextCategory = val
    },
    handleEnding(state, val) {
        state.ending = val
    },
    handlePlay(state, val) {
        state.play = val
    },
    handleVideo(state, val) {
        const video = document.querySelector('.bg-video video')
        val === 'pause' && video.pause()
        val === 'play' && video.play() && (state.currentCategory && (state.video = true))
        val === 'hide' && (state.video = false)
    },
    handleView(state, val) {
        switch (val) {
            case 'start':
            case 'intro':
                // xurealEX.gameEventStart()  <----------
                state.view = val
                break
            case 'select':
                state.view = val
                break
            case 'end':
                state.view = val
                    // xurealEX.gameEventOver(state.currentScore, state.totalCorrect, 12)  <----------
                break
            case 'category-1':
            case 'category-2':
            case 'category-3':
            case 'category-4':
                state.currentCategory = val
                state.currentLevel = 0
                state.levelProgress = 0
                state.nextQuestion = false
                state.view = 'question'
                break
        }
    },
    handleFact(state, val) {
        state.fact = val
    },
    handleMap(state, [val, cat, level]) {
        state.mapStatus[val][cat] = [...state.mapStatus[val][cat], level]
    },
    preloadImages(state, val) {
        let dir =
            process.env.NODE_ENV === 'production' ? '/internet-takeover/game/img/' : 'img/'
        let imgs = []
        val.forEach((img) => (imgs = [...imgs, `${dir}${img}`]))
        imgs.forEach((path) => (new Image().src = path))
    },
    handleRestart(state) {
        state.restart = true
    },
    handleFreeze(state, val) {
        state.freeze = val
    },
    handleWin(state) {
        state.win = true
    },
    lastCategory(state) {
        state.lastCategory = true
    },
    GA_DATASET(state, payload) {
        state.gaData.category = 'Internet Takeover | ' + state.questions[state.currentCategory].title
        state.gaData.question = payload.question
        state.gaData.choice = payload.choice
        state.gaData.value = payload.value
        state.gaData.textvalue = payload.textvalue
        window.dataLayer.push(state.gaData)
    },
    DATAPUSH(state) {
        // console.log(state.gaData)
        window.dataLayer.push(state.gaData)
            // xurealEX.gameEventQuestion(state.gaData.question, state.gaData.choice, state.gaData.textvalue);
    },
    GA_RESULTSET(state) {
        state.gaResult.numCorrect = state.currentScore
        state.currentScore > 8 ? state.gaResult.winLose = 1 : state.gaResult.winLose = 0
    },
    GA_STARTENDDATAPUSH(state, val) {
        console.log('GA: ' + val)
        val == 'start' ? window.dataLayer.push(state.gaStart) : window.dataLayer.push(state.gaResult)
    }
}

export const actions = {
    handleQuestion: ({ commit }) => {
        commit('randomizeIndex')
        commit('handleQuestion')
    },
    pushData: ({ commit }) => {
        commit('DATAPUSH')
    },
}
