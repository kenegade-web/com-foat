import data from '@/content/index.yml'
export const state = () => ({
    data,
    animate: '',
    counter: 20,
    engageAI: false,
    view: 'title',
    round: 0,
    //////DONT FORGET TO SET PAUSE FALSE THIS AFTER TESTING 
    pause: false,
    round1Trans: true,
    response: false,
    win: false,
    end: false,
    freeze: false,
    showActivateButton: false,
    started: false,
    success: false,
    restart: false,
    videoPlay: false,
    videoFile: "lightningTrans2.mp4",
    target: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
    },
    container: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
    },
    gaData: {
        event: 'QuestionAnswered',
        category: 'Version 1',
        question: '',
        choice: '',
        value: 0,
    },
    gaStart: {
        event: "GameStart",
        gameId: "Supercharged"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "Supercharged",
        numCorrect: "",
        winLose: 0
    },
    entry: {
        event_id: 'supercharged',
        // event_id: 'mobile_event',
        display_name: '',
        email: '',
        ntid: '',
        score: 0,
        time: '',
        timeRaw: ''
    },
    puzzle4: {
        "puzzle4TriLarge": {
            top: 0,
            left: 2,
            start: {
                x: 456,
                y: 400
            },
            placed: false
        },
        "puzzle4Trap": {
            top: 0,
            left: 0,
            start: {
                x: 1105,
                y: -40
            },
            placed: false
        },
        "puzzle4TriMed1": {
            top: 0,
            left: 159,
            start: {
                x: 406,
                y: 200
            },
            placed: false
        },
        "puzzle4TriMed2": {
            top: 0,
            left: 159,
            start: {
                x: 185,
                y: 225
            },
            placed: false
        },
        "pzle4TriLarge2": {
            start: {
                x: 892,
                y: 488
            },
        },
        "pzle4Rect": {
            start: {
                x: 1085,
                y: 320
            },
        },
        "pzle4Trap2": {
            start: {
                x: 240,
                y: -40
            },
        },
        "pzle4TriMed3": {
            start: {
                x: 98,
                y: 397
            },
        },
    },
    puzzle7:{
        "puzzle7TriLarge1": {
            top: 0,
            left: 0,
            start: {
                x: 480,
                y: 600
            },
            placed: false
        },
        "puzzle7TriLarge2": {
            top: 0,
            left: 2,
            start: {
                x: 856,
                y: 275
            },
            placed: false
        },
        "puzzle7Trap": {
            top: 0,
            left: 0,
            start: {
                x: 235,
                y: 225
            },
            placed: false
        },
        "puzzle7Square": {
            top: 0,
            left: 84,
            start: {
                x: 1056,
                y: 250
            },
            placed: false
        },
        "puzzle7TriSmall1": {
            top: 0,
            left: 0,
            start: {
                x: 356,
                y: 300
            },
            placed: false
        },
        "puzzle7TriSmall2": {
            top: 2,
            left: 8,
            start: {
                x: 0,
                y: 368
            },
            placed: false
        },
        "puzzle7TriMed": {
            top: 0,
            left: 159,
            start: {
                x: 956,
                y: 400
            },
            placed: false
        },
        "pzle7TrapLg": {
            top: 0,
            left: 159,
            start: {
                x: 105,
                y: 570
            },
            placed: false
        },
        "pzle7SquareSM": {
            top: 0,
            left: 159,
            start: {
                x: 425,
                y: 500
            },
            placed: false
        },
        "pzle7HexMD": {
            top: 0,
            left: 159,
            start: {
                x: 425,
                y: 500
            },
            placed: false
        }
        ,
        "pzle7HexSM": {
            top: 0,
            left: 159,
            start: {
                x: 425,
                y: 140
            },
            placed: false
        }
        ,
        "pzle7HexMD": {
            top: 0,
            left: 159,
            start: {
                x: 825,
                y: 550
            },
            placed: false
        }
        ,
        "pzle7TriMed2": {
            top: 0,
            left: 159,
            start: {
                x: 725,
                y: 600
            },
            placed: false
        }
        ,
        "pzle7SquareSM2": {
            top: 0,
            left: 159,
            start: {
                x: 625,
                y: 500
            },
            placed: false
        },
        "pzle7SquareLG": {
            top: 0,
            left: 159,
            start: {
                x: 225,
                y: 500
            },
            placed: false
        }
        ,
        "pzle7TrapSM": {
            top: 0,
            left: 159,
            start: {
                x: 645,
                y: 125
            },
            placed: false
        }
        ,
        "pzle7TrapWideMD": {
            top: 0,
            left: 159,
            start: {
                x: 945,
                y: 175
            },
            placed: false
        }
        ,
        "pzle7TrapWideLG": {
            top: 0,
            left: 159,
            start: {
                x: 1045,
                y: 525
            },
            placed: false
        }
        ,
        "pzle7TrapTallThin": {
            top: 0,
            left: 159,
            start: {
                x: 1200,
                y: 225
            },
            placed: false
        }
        ,
        "pzle7Circle": {
            top: 0,
            left: 159,
            start: {
                x: 45,
                y: 125
            },
            placed: false
        },
        "pzle7TriTiny": {
            top: 0,
            left: 159,
            start: {
                x: 945,
                y: 125
            },
            placed: false
        },
        "pzle7TrapWideThin": {
            top: 0,
            left: 159,
            start: {
                x: 245,
                y: 380
            },
            placed: false
        }
    }
    // axiosLink: 'https://games.renegadecommunications.com/game-api/public',
    // axiosLink: 'http://127.0.0.1:8000'
})


export const getters = {
    gameData: state => state.data.game,
    round1Data: state => state.data.round1,
    introData: state => state.data.intro,
    transData: state => state.data.transition,
    howToData: state => state.data.howTo,
    outroData: state => state.data.results,
    formData: state => state.data.intro.form
}

export const mutations = {
    handleView(state) {
        switch (state.view) {
            case 'title':
                state.view = 'intro'
                break
            case 'intro':
                state.view = 'howto'
                break
            case 'howto':
            case 'interstitial':
                state.view = 'game'
                state.round++
                this.commit('handleFreeze', { val: true, time: 3500 })
            ////////    
                break
            case 'game':
                state.end ?  this.commit('handleEnd')  :  (state.view ='interstitial', this.commit('setPause'), this.commit('handleSuccess'))
                break
            case 'outro':
                this.commit('handleAnimate', 'restart')
                break
        }
    },

    handleVideo(state, payload) {
        payload.video && (state.videoFile = payload.video) 
        // state.videoFile = payload.video
        state.videoPlay = payload.val
        if (payload.val == 'play') {
            setTimeout(() => {
                (state.view == 'title' || state.view =='howto') && this.commit('handleView')
                this.commit('handleVideo', {  val: "stop",  time: 900 })
            }, payload.time);
        }
    },
    handleStart(state) {
        state.animate = 'gameTrans'
        // this.commit('GA_STARTENDDATAPUSH', 'start')
    },
    handleHowTo(state) {
        state.animate = 'introTrans'
        // this.commit('GA_STARTENDDATAPUSH', 'start')
    },
    handleAnimate(state, val) {
        state.animate = val
    },
    showActivateButton(state, val) {
        state.showActivateButton = val
    },

    handleTarget(state, payload) {
        state.target.top = payload.top
        state.target.left = payload.left
        state.target.bottom = payload.bottom
        state.target.right = payload.right
        state.puzzle7['puzzle7TriLarge1'].top = Math.floor(payload.height/2)
        state.puzzle7['puzzle7TriMed'].left = Math.floor(payload.width/2)
        state.puzzle7['puzzle7Square'].left = Math.floor(payload.width/3.5)
        state.puzzle7['puzzle7Trap'].top = Math.floor(payload.height/4.1)
        state.puzzle7['puzzle7Trap'].left = Math.floor(payload.left*(1/4))
        state.puzzle7['puzzle7TriSmall2'].top = Math.floor(payload.height/3.5)
        state.puzzle7['puzzle7TriSmall2'].left = Math.floor(payload.width / 2)
        state.puzzle4['puzzle4TriMed1'].left = Math.floor(payload.width/2)
        state.puzzle4['puzzle4TriMed2'].left = Math.floor(payload.width/2)
        state.puzzle4['puzzle4TriMed2'].top = Math.floor(payload.height / 2)
        state.puzzle4['puzzle4TriMed2'].top = Math.floor(payload.height / 2)
    },
    handleContainer(state, payload) {
        state.container.top = payload.top
        state.container.left = payload.left
        state.container.bottom = payload.bottom
        state.container.right = payload.right
    },

    placePieces(state) {
        let windowWidth = window.innerWidth
        let windowHeight = window.innerHeight
        ///SET ALL THE X POSITIONS FOR THE PUZZLE PIECES
        state.puzzle4['puzzle4TriMed1'].start.x = Math.floor(state.target.right )
        state.puzzle4['pzle4Rect'].start.x = Math.floor(state.target.right + windowWidth / 4)
        state.puzzle4['puzzle4TriLarge'].start.x = Math.floor(state.target.left -  windowWidth/5)
        state.puzzle4['puzzle4TriMed2'].start.x = Math.floor(state.target.left -  windowWidth/4.5)
        state.puzzle4['pzle4Trap2'].start.x = Math.floor(state.target.left -  windowWidth/3)
        state.puzzle4['puzzle4Trap'].start.x = Math.floor(state.target.left +  windowWidth/3)
        state.puzzle4['pzle4TriLarge2'].start.x = Math.floor(state.target.left +  windowWidth/5)
        
        state.puzzle7['puzzle7Square'].start.x = Math.floor(state.target.right +  windowWidth/4)
        state.puzzle7['puzzle7TriSmall1'].start.x = Math.floor(state.target.left -  windowWidth/6)
        state.puzzle7['puzzle7TriLarge2'].start.x = Math.floor(state.target.right +  windowWidth/16)
        state.puzzle7['puzzle7TriMed'].start.x = Math.floor(state.target.right +  windowWidth/6)
        state.puzzle7['puzzle7Trap'].start.x = Math.floor(state.target.left - windowWidth/4)
        state.puzzle7['puzzle7TriLarge1'].start.x = Math.floor(state.target.left - windowWidth/16)
        state.puzzle7['pzle7TrapTallThin'].start.x = Math.floor(state.target.right + windowWidth/3)
        state.puzzle7['pzle7TrapWideLG'].start.x = Math.floor(state.target.right +  windowWidth/6)
        state.puzzle7['pzle7TriTiny'].start.x = Math.floor(state.target.right +  windowWidth/14)
        state.puzzle7['pzle7HexMD'].start.x = Math.floor(state.target.right +  windowWidth/16)
        state.puzzle7['pzle7TrapWideMD'].start.x = Math.floor(state.target.right +  windowWidth/7)
        state.puzzle7['pzle7TriMed2'].start.x = Math.floor(state.target.left +  windowWidth/12)
        state.puzzle7['pzle7SquareSM2'].start.x = Math.floor(state.target.right)
        state.puzzle7['pzle7TrapSM'].start.x = Math.floor(state.target.left + windowWidth/16)
        state.puzzle7['pzle7HexSM'].start.x = Math.floor(state.target.left - windowWidth/12)
        state.puzzle7['pzle7TrapWideThin'].start.x = Math.floor(state.target.left - windowWidth/4)
        state.puzzle7['pzle7SquareLG'].start.x = Math.floor(state.target.left - windowWidth/5)
        state.puzzle7['pzle7SquareSM'].start.x = Math.floor(state.target.left - windowWidth/8)
        state.puzzle7['pzle7TrapLg'].start.x = Math.floor(state.target.left - windowWidth/3)
        state.puzzle7['pzle7Circle'].start.x = Math.floor(state.target.left - windowWidth / 2.5)
        
        ///SET ALL THE Y POSITIONS FOR THE PUZZLE PIECES
        state.puzzle4['pzle4Rect'].start.y = Math.floor(state.container.bottom - windowHeight/3 )
        state.puzzle4['puzzle4Trap'].start.y = Math.floor(state.container.top - windowHeight/16)
        state.puzzle4['puzzle4TriLarge'].start.y = Math.floor(state.container.bottom - windowHeight/2)
        state.puzzle4['pzle4TriLarge2'].start.y = Math.floor(state.container.bottom - windowHeight/2.2)
        state.puzzle4['puzzle4TriMed2'].start.y = Math.floor(state.container.bottom - windowHeight/1.25)
        state.puzzle4['pzle4Trap2'].start.y = Math.floor(state.container.top - windowHeight/8)
        
        state.puzzle7['pzle7TrapTallThin'].start.y = Math.floor(state.container.top - windowHeight/16)
        state.puzzle7['pzle7TrapWideLG'].start.y = Math.floor(state.container.bottom - windowHeight/4)
        state.puzzle7['puzzle7Square'].start.y = Math.floor(state.container.top + windowHeight/4)
        state.puzzle7['puzzle7TriSmall1'].start.y = Math.floor(state.container.top + windowHeight/12)
        state.puzzle7['puzzle7TriLarge2'].start.y = Math.floor(state.container.top + windowHeight/12)
        state.puzzle7['puzzle7TriMed'].start.y = Math.floor(state.container.top + windowHeight/4)
        state.puzzle7['pzle7TrapWideMD'].start.y = Math.floor(state.container.top - windowHeight/8)
        state.puzzle7['puzzle7Trap'].start.y = Math.floor(state.container.top)
        state.puzzle7['pzle7HexMD'].start.y =  Math.floor(state.container.bottom - windowHeight/4)
        state.puzzle7['pzle7TriTiny'].start.y =  Math.floor(state.container.top - windowHeight/15)
        state.puzzle7['pzle7TriMed2'].start.y = Math.floor(state.container.bottom - windowHeight/4)
        state.puzzle7['puzzle7TriLarge1'].start.y = Math.floor(state.container.bottom - windowHeight/4)
        state.puzzle7['pzle7SquareSM2'].start.y = Math.floor(state.container.bottom - windowHeight/3)
        state.puzzle7['pzle7TrapSM'].start.y = Math.floor(state.container.top - windowHeight/15)
        state.puzzle7['pzle7HexSM'].start.y = Math.floor(state.container.top - windowHeight/13)
        state.puzzle7['pzle7TrapWideThin'].start.y = Math.floor(state.container.top + windowHeight/5)
        state.puzzle7['pzle7SquareLG'].start.y = Math.floor(state.container.bottom - windowHeight/3.25)
        state.puzzle7['pzle7TrapLg'].start.y = Math.floor(state.container.bottom - windowHeight/3.25)
        state.puzzle7['pzle7SquareSM'].start.y =  Math.floor(state.container.bottom - windowHeight/3.75)
        state.puzzle7['pzle7Circle'].start.y = Math.floor(state.container.top - windowHeight/15)
        
    },

    handleAI(state) {
        state.engageAI == false ? (this.commit('resetProgress'), state.engageAI = true, setTimeout(() => { this.commit('handleAI') }, 5)) : state.engageAI = false
    },
    checkPiece(state, payload) {
        let left, top, tri1Top, tri2Top
        const checkBetween = (num) => num > -15 && num < 15
        if (state.round == 1 && state['puzzle4'][payload.id]) {
            left = state['puzzle4'][payload.id].left
            top = state['puzzle4'][payload.id].top
            ///THIS IS A LOT OF CODE TO ACCOMODATE THE 2 MEDIUM TRIANGLES
            tri1Top = state['puzzle4']['puzzle4TriMed1'].top
            tri2Top = state['puzzle4']['puzzle4TriMed2'].top
            if (payload.id == 'puzzle4TriMed1' || payload.id == 'puzzle4TriMed2') {
                state['puzzle4'][payload.id].placed = checkBetween(Math.floor(state.target.left + left - payload.pieceLeft)) && (checkBetween(Math.floor(state.target.top + tri1Top - payload.pieceTop)) || checkBetween(Math.floor(state.target.top + tri2Top - payload.pieceTop)))
            } else {
                state['puzzle4'][payload.id].placed = checkBetween(Math.floor(state.target.left + left - payload.pieceLeft)) && checkBetween(Math.floor(state.target.top + top - payload.pieceTop))
            }
        } else {
            if (state['puzzle7'][payload.id]) {
                left = state['puzzle7'][payload.id].left
                top = state['puzzle7'][payload.id].top
                // console.table(["Piece: "+payload.id, "targetLeft:"+state.target.left, "left: "+left, "pieceLeft: "+payload.pieceLeft, "targetTop: "+state.target.top, "top: "+top, "pieceTop: "+payload.pieceTop])
                console.table(['leftDiff:' +Math.floor(state.target.left + left - payload.pieceLeft), 'topDiff: '+Math.floor(state.target.top + top - payload.pieceTop)])
                state['puzzle7'][payload.id].placed = checkBetween(Math.floor(state.target.left + left - payload.pieceLeft)) && checkBetween(Math.floor(state.target.top + top - payload.pieceTop))
            }
        }
        this.commit('checkProgress')

    },
    
    checkProgress(state) {
        if (state.round == 1) {
            let placed = Object.keys(state.puzzle4).filter(item => { return state.puzzle4[item].placed == true })
            console.log('placed', placed)
            placed.length == 4 && (
                this.commit('handleVideo', { val: "play", video: "lightningTrans2.mp4", time: 900 }),
                setTimeout(() => { this.commit('handleView') }, 500),
                this.dispatch("audio/handleAudio", { mode: "play", audioId: "lightning1" }),
                setTimeout(() => {
                    this.dispatch("audio/handleAudio", { mode: "play", audioId: "grow" })
                }, 1000)
            )
        } else {
            let placed = Object.keys(state.puzzle7).filter(item => { return state.puzzle7[item].placed == true })
            console.log('placed', placed)
            if (placed.length == 7) {
                this.commit('handleVideo', { val: "play", video: "superlogo.mp4", time: 7000 })
                this.dispatch("audio/handleAudio", { mode: "play", audioId: "superending" })
                setTimeout(() => {
                    this.commit('handleEnd', true)
                }, 6000)
            }
        }
    },

    resetProgress(state) {
        if (state.round == 0) {
            Object.keys(state.puzzle7).forEach(piece => {
                state.puzzle7[piece].placed = false
            })
            Object.keys(state.puzzle4).forEach(piece => {
                state.puzzle4[piece].placed = false
            })
        } else {
            let puzzle = state.round == 1 ? state.puzzle4 : state.puzzle7
            Object.keys(puzzle).forEach(piece => {
                puzzle[piece].placed = false
            })
        }
    },
    handleRound1Trans(state) {
        state.round1Trans = !state.round1Trans
    },
    handleSuccess(state, val) {
        if (val == false) {
            state.success = val
        } else {
            state.success = !state.success
        }
    },
    resetCounter(state, val) {
        state.counter = val  
    },
    startCounter(state, val) {
        val ? state.counter-- : state.counter = state.counter
    },
    reverseCounter(state, val) {
        val ? state.counter++ : state.counter = state.counter
    },
    setPause(state) {
        state.pause = !state.pause
    },
    setFreeze(state, val) {
        state.freeze = val
    },
    handleFreeze(state, { val, time }) {
        state.freeze = val
        setTimeout(() => this.commit('setFreeze', !val), time)
    },
    handleEnd(state, val) {
        this.commit('handleSuccess', val)
        this.dispatch("audio/handleAudio", { mode: "stop", audioId: "super_ambiant" })
        state.view = 'outro'
        state.counter = 0
    },
    handleRestart(state) {
        state.view = 'game',
        state.pause = true,
        state.animate = '',
        state.counter = 0,
        state.round = 2,
        state.round1Trans = true,
        state.characterBank = [],
        state.end = false,
        state.freeze = false,
        state.success = false,
        state.showActivateButton = true,
        state.entry = {
            event_id: 'supercharged',
            display_name: '',
            email: '',
            ntid: '',
            score: 0,
            time: '',
            timeRaw: ''
        },
        this.commit('resetProgress')
        state.restart = !state.restart
    },
    //GOOGLE ANALYTICS STUFF
    GA_DATAHANDLE(state, payload) {
        state.gaData.category = payload.category
        state.gaData.question = payload.question
        state.gaData.choice = payload.choice
        window.dataLayer.push(state.gaData)
            // console.log(state.gaData.event)
    },
    GA_RESULTSET(state) {
        state.gaResult.numCorrect = state.correct.length
        state.gaResult.winLose = state.correct.length > 2 ? 1 : 0
        this.commit('GA_STARTENDDATAPUSH', 'end')
    },
    GA_STARTENDDATAPUSH(state, val) {
        val == 'start' ? window.dataLayer.push(state.gaStart) : window.dataLayer.push(state.gaResult)
    },
    preloadVideos(state, val) {
        let dir = process.env.NODE_ENV === "production" ? '/supercharged/game/video/' : '~/static/video/'
        // let dir = process.env.NODE_ENV === "production" ? '/vid/spooky/' : '/img/spooky/'
        let vids = []
        val.forEach(vid => (vids = [...vids, `${dir}${vid}`]))
        vids.forEach(path => (new Image().src = path))
    },
}

export const actions = {
    startCounter: ({ commit, state }) => {
        let timer = setInterval(() => {
            if ((state.counter === 0 && state.round == 1) || state.success) {
                clearInterval(timer)
                console.log('clearTimer!!')
                // commit('handleView')
            } else if (state.counter === 120 && state.round == 2) {
                clearInterval(timer)
                commit('handleEnd', false)
            } else {
                state.pause
                ? (commit('startCounter', false), commit('reverseCounter', false))
                : state.round === 1 ? commit('startCounter', true) : commit('reverseCounter', true)
            } 
        }, 1000)
    },
    // reverseCounter: ({ commit, state }) => {
    //     setInterval(() => {
    //         state.pause
    //             ? commit('reverseCounter', false)
    //             : state.round === 2 ? commit('reverseCounter', true) : null
    //     }, 1000)
    // },
}