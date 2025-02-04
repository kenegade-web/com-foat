// Import data files
import data from '@/content/index.yml'
import dummy from '@/content/dummy.yml'

// Define initial state
export const state = () => ({
    // Data imports
    data,
    dummy,

    // View state
    view: 'game',
    animate: '',
    modal: false,
    // dock: 'false',
    dock: true,

    // Game progress
    intro: 1,
    outro: false,
    carl: 0,
    note: 0,
    room: 1,
    combo: false,

    // Team state
    isTeam: false,
    isLeader: true,
    addTeam: false,
    teamMembers: [],
    teamLeader:{},

    // Game state
    current: '',
    //complete: [kiosk]
    complete: [0,0,0,0,0,0,0],
    roomWin: 0,
    isRestart: false,
    clearChecks: false,

    // Mini-game states
    matchRight: [0],
    pickRight: [0],
    computerIcons: [0],
    officeRight: 0,
    firstMatch: 0,
    receptionRight: [0],
    tooFew: false,
    tooMany: false,
    wrongChoice: false,

    // Form state
    form: false,
    formResponse: '',
    prevMatch: 0,

    // Win states
    wonPhone: false,
    wonMatch: false,
    wonPick: false,
    wonComputer: false,
    wonReception: false,
    wonMap: false,

    // Game flags
    isOffice: false,
    metaGameOpen: false,
    wrongPhone: false,
    mapIntro: false,
    mapSelect: 0,
    mapDetail: false,
    lastMinute: false,
    lastSecond: false,
    result: '',

    // UI sizes
    boardSize: {},
    modalSize: {},

    // Game controls
    dismissRound: false,
    videoWatched: [],
    freeze: false,

    // Leaderboard
    leaderboard: [],
    boardScroll: false,
    showLeaderboard: false,
    sortMetric:'time_3_raw',

    // Timer state
    time: '',
    timeRaw: '',
    timerGo: false,
    timeStopped: false,
    timeRestart: false,
    timerReset: false,
    leaderVersion:'singleResults',

    // Analytics data
    gaData: {
        event: 'QuestionAnswered',
        category: '',
        question: '',
        choice: '',
        value: 0,
    },
    gaStart: {
        event: "GameStart",
        gameId: "Solutions Explorer"
    },
    gaResult: {
        event: "GameEnd",
        gameId: "Solutions Explorer",
        numCorrect: "",
        winLose: 0
    },

    // Player/team data
    entry: {
        event_id: 'solutions-explorer',
        team_name: '',
        display_name: '',
        email: '',
        time_1: '',
        time_1_raw: 1000000,
        time_2: '',
        time_2_raw: 1000000,
        time_3: '',
        time_3_raw: 1000000
    },

    // API endpoint
    // axiosLink: 'http://api.monkeys.test',
    axiosLink: 'https://game-api.xcentercentral.com'
    // axiosLink: 'https://games.renegadecommunications.com/game-api/public',
})

// Getters for accessing state data
export const getters = {
    // Get task data for current room
    tasks: state => state.data.tasks[`room${state.room}`],
    taskData: state => (state.room === 1 && state.complete[5]) ?  state.data.questions['room1Alt'] : state.data.questions[`room${state.room}`],
    introData: state => state.data.intro[`room${state.room}`],
    outroData: state => state.data.results[`room${state.room}`],
    finishData: state => state.data.results.finish,

    // Get modal data based on room
    modalData: state => (state.room === 1 && !state.complete[5])
        ? ['kiosk',  'magazines', 'painting', 'receptionist', 'door']
        : state.room === 2
        ? ['tablet', 'otoscope', 'laptop', 'stool', 'door']
        : state.room === 3 
        ? ['phone', 'computer', 'coffee','deskphone', 'door']
        : ['magazines', 'painting', 'receptionist']
}

// State mutations
export const mutations = {

    // Handle view changes
    handleView(state) {
        switch (state.view) {
            case 'game':
                state.intro = 0
                state.animate = 'intro'
                setTimeout(() => this.commit('handleTimer'), 1500)
                break
        }
    },

    // Handle exit actions
    handleExit(state) {
        switch (state.intro) {
            case 1 :
            case 2 :
            case 3 :
                this.commit('handleIntroRestart')
                break
            case 0 :
                !state.outro ? (this.commit('handleRestart')) : (this.commit('handleOutroRestart'))
                break
        }
    },

    // Reset intro state
    handleIntroRestart(state) {
        state.intro = 1
        state.form = false
        state.isTeam = false
        state.isLeader = true
        state.addTeam = false
        state.teamMembers = []
        state.teamLeader = {}
        state.videoWatched = []
    },

   
    // Toggle restart flag
    handleIsRestart() {
        state.isRestart = !state.isRestart
    },

    // Set animation state
    handleAnimate(state, val) {
        state.animate = val
    },


    // Toggle modal
    handleModal(state) {
        state.modal = !state.modal
    },

    // Increment intro counter
    handleIntro(state) {
        state.intro++
    },


    // Toggle meta game
    handleMetaGame(state) {
        state.metaGameOpen = !state.metaGameOpen
    },

    // Set current task and show modal
    handleCurrent(state, val) {
        state.modal = true
        state.current = val
        state.animate = 'modal'
    },

    // Handle task completion
    handleComplete(state, val) {
        // For room 1 tasks
        if(state.room === 1 && !state.complete[5]) {
            // Task 1: Auto-complete with check animation
            state.current === 1 && (state.complete[1] = 1, state.animate = 'check')

            // Tasks 2-4: Complete if correct
            state.current === 2 && val === 'correct' && (state.complete[2] = 1)
            state.current === 3 && val === 'correct' && (state.complete[3] = 1)
            state.current === 4 && val === 'correct' && (state.complete[4] = 1)

            // Task 5: Complete if Task 1 done
            state.current === 5 && state.complete[1] && (
                // state.complete[5] = 1,
                // state.animate = 'check',
                this.commit('handleDismissRound', true)
            )

            // Check all complete
            // state.complete.length === 8 && state.complete.reduceRight((a, b) => a + b) === 7 && setTimeout(() => {
            //     this.commit('handleDismissRound', true)
            // }, 1000)
        }

        // For room 2 tasks
        if(state.room === 2) {
            // Task completions
            state.current === 1 && val === 'correct' && (state.complete[2] = 1)
            state.current === 2 && state.complete[7] && (state.complete[1] = 1, state.animate = 'check')
            state.current === 3 && (state.complete[3] = 1, state.animate = 'check')
            state.current === 4 && val === 'correct' && (state.complete[4] = 1)
            state.current === 5 && (state.complete[2] && state.complete[3]) && (this.commit('handleDismissRound', true))
        }

        // For room 3 tasks
        if (state.room === 3) {
            console.log(state.current)
            // Task completions
            state.current === 2 && val === 'correct'  && (state.complete[4] = 1, state.animate = 'check')
            // state.current === 3 && (state.complete[2] = 1, state.animate = 'check')
            state.current === 4 && (state.complete[5] = 1, state.animate = 'check')
            state.current === 5 && (state.complete[4] && state.complete[5]) && (this.commit('handleDismissRound', true))
        }

        if(state.room === 1 && state.complete[5]) {
            state.current === 3 && val === 'correct' && (state.complete[6])
        }
    },

    // Set board dimensions
    setBoardSize(state, payload) {
        state.boardSize = {width: payload[0] + 'px', height: payload[1] + 'px'}
        state.modalSize = {width: (payload[0] - 50) + 'px', height: (payload[1] - 50) + 'px'}
    },

    // Handle matching game
    handleMatch(state, val) {
        state.firstMatch === 0
        ? (state.firstMatch = +val.target.dataset.match, state.prevMatch = val.target)
        : state.firstMatch === +val.target.dataset.match
        ? (state.matchRight = [+val.target.dataset.match, ...state.matchRight],
            (state.firstMatch = 0))
            : state.firstMatch = 0
            console.log('firstMatch: ' + state.firstMatch, 'match' + val.target.dataset.match)
            const all = [0,1,2,3,4]
            all.every(el => state.matchRight.includes(el)) && (
                state.wonMatch = true,
                state.animate = 'check'
            )
    },


    // Handle round dismissal
    handleDismissRound(state, val) {
        state.dismissRound = val
    },

    // Handle game end
    handleEnd(state) {
        console.log('end')
        state.result = 'win',
        state.outro = true,
        state.animate = 'outro'
        state.modal = false
        state.roomWin = state.room
    },
    // Handle game end
    handleRoom(state) {
        state.animate = 'examIn'
        state.room == 1 ? (state.room = 2, state.animate = 'examIn') :
            state.room == 2 ? (state.animate = 'clinicIn', state.room = 3) :
                state.room == 3 ? state.room = 1 :
                    null
    },

    // Handle pick game
    handlePick(state, val) {
        state.pickRight.includes(+val.currentTarget.dataset.pick)
            ? (state.pickRight.splice(state.pickRight.indexOf(+val.currentTarget.dataset.pick), 1))
            : state.pickRight = [+val.currentTarget.dataset.pick, ...state.pickRight]

            state.pickRight.reduceRight((a, b) => a + b) === 15 && state.pickRight.length === 6 && (state.wonPick = true)
    },
    // Handle pick game
    handleReception(state, val) {
        state.wrongChoice = state.tooFew = state.tooMany = false
        state.receptionRight.includes(+val.currentTarget.dataset.pick)
            ? (state.receptionRight.splice(state.receptionRight.indexOf(+val.currentTarget.dataset.pick), 1))
            : state.receptionRight = [+val.currentTarget.dataset.pick, ...state.receptionRight]
        if (state.receptionRight.length === 9) {
            state.receptionRight.reduceRight((a, b) => a + b) === 52 ? (state.wonReception = true) :
                state.wrongChoice = true
        } else if (state.receptionRight.length > 9) {
            state.tooMany = true
        } else {
            state.tooFew = true
        }
    },
    resetReception(state) {
        state.receptionRight = [0]
    },

    // Complete kiosk game
    setComputer(state) {
        state.wonComputer = true
    },

    // Complete kiosk game
    setReception(state) {
        state.wonReception = true
    },

    // Complete map game
    setMap(state) {
        state.wonMap = true
    },

    // Handle Computer game
    handleComputer(state, val) {
        state.computerIcons.includes(+val.currentTarget.dataset.pick)
            ? (state.computerIcons.splice(state.computerIcons.indexOf(+val.currentTarget.dataset.pick), 1))
            : state.computerIcons = [+val.currentTarget.dataset.pick, ...state.computerIcons]

            const active = document.querySelectorAll('#pick.active')
            const all = [0,1,2,3,4,5]
            all.every(el => state.computerIcons.includes(el)) && state.computerIcons.length === 6 && (
                active.forEach((el) => el.classList.add('right')),
                this.commit('handleFreeze', { val: true, time: 1500 }),
                setTimeout(() => this.commit('setComputer'), 1500)
            )
    },

    // Handle map selection
    handleMap(state, val) {
        state.mapSelect = +val.currentTarget.dataset.pick - 1
        state.mapRight.includes(+val.currentTarget.dataset.pick)
            ? (state.kioskRight.splice(state.mapRight.indexOf(+val.currentTarget.dataset.pick), 1))
            : state.mapRight = [+val.currentTarget.dataset.pick, ...state.mapRight]
    },

    // Preload images
    preloadImages(state, val) {
        let dir = process.env.NODE_ENV === "production" ? '/healthcare-explorer/game/img/' : '/img/'
        let imgs = []
        val.forEach(img => (imgs = [...imgs, `${dir}${img}`]))
        imgs.forEach(path => (new Image().src = path))
    },

    // Handle player count
    handlePlayers(state, val) {
      state.isTeam = val > 1 ?? true
      val > 1 ? sessionStorage.setItem('team', true) : sessionStorage.setItem('team', false)
      state.entry.event_id = state.isTeam ? 'healthcare-group' : 'healthcare-single'
    },

    // Set team leader
    handleLeader(state, val) {
        state.teamLeader = Object.assign({}, state.entry)
        state.isLeader = val
    },

    // Add team member
    addTeamMember(state) {
      let tempEntry = Object.assign({}, state.entry)
      state.teamMembers.push(tempEntry)
    },

    // Handle form display
    handleForm(state, val) {
      state.form = val
    },

    // Update entry data
    handleEntry(state, payload) {
      state.entry.display_name = payload.display_name
      state.entry.email = payload.email
    },

    // Reset entry to leader
    resetEntry(state) {
      state.entry.display_name = state.teamLeader.display_name
      state.entry.email = state.teamLeader.email
    },

    // Start timer
    handleTimer(state) {
      this.commit('timerFirstGo')
    },

    // Last minute warning
    lastMinute(state) {
      state.lastMinute = true
    },

    // Last second warning
    lastSecond(state) {
          state.lastSecond = true
    },

    // Stop timer on fail
    stopTimerFail(state) {
        state.timeStopped = true
        state.result = 'lose',
        state.outro = true,
        state.animate = 'outro'
   },

    // Stop timer on win
    stopTimerWin(state) {
        state.timerGo = false
    },

    // Pause timer
    pauseTimer(state) {
        state.timerGo = !state.timerGo
    },

    // Start timer first time
    timerFirstGo(state) {
        state.timerGo = !state.timerGo, state.started = true
    },

    // Set freeze state
    setFreeze(state, val) {
        state.freeze = val
    },

    // Handle freeze with timeout
    handleFreeze(state, { val, time }) {
        state.freeze = val
        setTimeout(() => this.commit('setFreeze', !val), time)
    },

    // Set combo time
    setComboTime(state, val) {
      state.entry.time_3 = val
    },

    // Set entry time
    setEntryTime(state, payload) {
      console.log(`room ${state.room} time ${payload.time}`)

      state.room == 1 ? (
        state.entry.time_1 = payload.time,
        state.entry.time_1_raw = payload.timeRaw
      ) : (
        state.entry.time_2 = payload.time,
        state.entry.time_2_raw = payload.timeRaw
        )

        if (state.combo) {
          state.entry.time_3_raw = (state.entry.time_1_raw + state.entry.time_2_raw)
          this.dispatch('convertComboTime')
      }
      this.dispatch('postScore')
      state.timeStopped = false

      console.log(`state entry - time1 ${state.entry.time_1} - time2 ${state.entry.time_2} - time3 ${state.entry.time_3} `)
    },

    // Set leaderboard data
    setLeaderboard(state, payload) {
      state.leaderboard = JSON.parse(JSON.stringify(payload))
    },

    // Sort leaderboard
    sortLeaderboard(state, payload) {
      state.sortMetric = payload.sortMetric
      state.sortedLeaderboard =  payload.leaderboardData.sort((a, b) => { return a[payload.sortMetric] - b[payload.sortMetric]})
    },

    // Set leaderboard version
    setLeaderVersion(state, payload) {
      state.leaderVersion = payload
    },

    // Start board scroll
    startBoardScroll(state) {
        state.boardScroll = true
        console.log('start')
    },

    // Set user data
    setUser(state, payload) {
        state.entry.team_name = payload.team_name !== '' ? payload.team_name : ''
        state.entry.display_name = payload.display_name
        state.entry.email = payload.email
        this.dispatch('postScore', state.entry)
    },

    // Set team data
    setTeam(state) {
        this.dispatch('postTeam')
    },

    // Handle form response
    handleFormResponse(state, val) {
        val === 'success' ?
            state.formResponse = state.data.form.formResponse :
            state.formResponse = 'Something went wrong.<br>Please try again.'
    },

    // Handle Google Analytics data
    GA_DATAHANDLE(state, payload) {
       gtag('event', 'room_click', {
        'category': 'myAppName',
        'screen_name': 'Home'
      });
    },

    // Set GA results
    GA_RESULTSET(state) {
        state.gaResult.numCorrect = state.correct.length
        state.correct.length === 15 ? state.gaResult.winLose = 1 : state.gaResult.winLose = 0
        this.commit('GA_STARTENDDATAPUSH', 'end')
    },

    // Push GA start/end data
    GA_STARTENDDATAPUSH(state, val) {
        // val == 'start' ? window.dataLayer.push(state.gaStart) : window.dataLayer.push(state.gaResult)
        // console.log(val === 'end' && state.gaResult)
    },

     // Reset game state after outro
    handleOutroRestart(state) {
        state.room = 1
        state.result = ''
        state.outro = false
        state.animate = ''
        state.complete = [0,0,0,0,0,0,0]
        state.current = 'outro'
        state.dock = 'false'
        state.modal = false
        state.timerReset = true
        state.clearChecks = true
        state.isRestart = true
        state.intro = 2
        state.outro = false
        state.carl = 0
        state.note = 0
        state.isTeam = false
        state.isLeader = true
        state.addTeam = false
        state.teamMembers = []
        state.teamLeader = {}
        state.matchRight = [0]
        state.receptionRight = [0]
        state.kioskRight = [0]
        state.officeRight = 0
        state.mapRight = [0]
        state.firstMatch = 0
        state.form = false
        state.formResponse = ''
        state.prevMatch = 0
        state.wonPhone = false
        state.wonMatch = false
        state.wonPick = false
        state.wonKiosk = false
        state.wonOffice = false
        state.wonMap = false
        state.isOffice = false
        state.metaGameOpen = false
        state.wrongPhone = false
        state.mapIntro = false
        state.mapSelect = 0
        state.mapDetail = false
        state.lastMinute = false
        state.lastSecond = false
        state.dismissRound = false
        state.videoWatched = []
        state.freeze = false
        state.time = ''
        state.timeRaw = ''
        state.timerGo = false
        state.timeStopped = false
        state.timeRestart = false
        state.timerReset = false
    },

    // Reset game state
    handleRestart(state) {
        state.room = 1
        state.result = ''
        state.outro = false
        state.animate = 'outro'
        state.complete = [0,0,0,0,0,0,0]
        state.current = ''
        state.dock = 'false'
        state.modal = false
        state.timerReset = true
        state.clearChecks = true
        state.isRestart = true
        state.intro = 2
        state.outro = false
        state.carl = 0
        state.note = 0
        state.isTeam = false
        state.isLeader = true
        state.addTeam = false
        state.teamMembers = []
        state.teamLeader = {}
        state.matchRight = [0]
        state.receptionRight = [0]
        state.kioskRight = [0]
        state.officeRight = 0
        state.mapRight = [0]
        state.firstMatch = 0
        state.form = false
        state.formResponse = ''
        state.prevMatch = 0
        state.wonPhone = false
        state.wonMatch = false
        state.wonPick = false
        state.wonKiosk = false
        state.wonOffice = false
        state.wonMap = false
        state.isOffice = false
        state.metaGameOpen = false
        state.wrongPhone = false
        state.mapIntro = false
        state.mapSelect = 0
        state.mapDetail = false
        state.lastMinute = false
        state.lastSecond = false
        state.dismissRound = false
        state.videoWatched = []
        state.freeze = false
        state.time = ''
        state.timeRaw = ''
        state.timerGo = false
        state.timeStopped = false
        state.timeRestart = false
        state.timerReset = false
    },

}

// Actions
export const actions = {

  // Set players and show form
  setPlayersAndForm({ commit }, val) {
    commit('handlePlayers', val)
    commit('handleForm', true)
  },

  // Push analytics data
  pushData: ({ commit }) => {
      commit('GA_DATAPUSH')
  },

  // Get leaderboard data
  getLeaderboard({ commit, state }) {
      this.$axios.get(state.axiosLink + '/solutions-leaderboard/'+state.entry.event_id)
          .then(res => {
              commit('setLeaderboard', res.data)
          }).catch(err => console.log(err))
  },

  // Convert combo time
  convertComboTime({ commit , state}) {
      let milliseconds = Math.floor((state.entry.time_3_raw / 10) % 100);
      let seconds = Math.floor((state.entry.time_3_raw / 1000) % 60);
      let minutes = Math.floor((state.entry.time_3_raw / 1000 / 60) % 60);
      let totalTime= minutes + ":" + seconds + ":" + milliseconds
      commit('setComboTime', totalTime)
  },

  // End current round
  endRound({ commit, state }) {
    this.commit('handleEnd')
    this.commit('stopTimerWin')
    },
  
  // End current round
  nextRoom({ commit }) {
    this.commit('handleRoom')
    // this.commit('stopTimerWin')
  },

  // Post team data
  postTeam({ commit, state }) {
    this.$axios.post(state.axiosLink + '/solutions-leaderboard/' + state.entry.event_id, state.teamMembers)
      .then(res => {
        commit('handleForm', false)
        commit('handleIntro')
        commit('resetEntry')
        console.log(res)
      }).catch(err => {
          this.dispatch('postScore', state.entry)
            ////ADDED CODE FOR GETTING THROUGH CLIENT MEETING///
            // commit('handleForm', false)
            // commit('handleIntro')
            // console.log(err)
            ////////////////// KILL THIS IN PRODUCTION //////

            //this.dispatch('formResponse')
            // commit('handleForm', false)
            // commit('handleIntro')
            // console.log(err)
            // commit('handleFormResponse', 'fail')        ////ADDED CODE FOR GETTING THROUGH CLIENT MEETING///
            // commit('handleForm', false)
            // commit('handleIntro')
            // console.log(err)
            ////////////////// KILL THIS IN PRODUCTION //////

            //this.dispatch('formResponse')
            // commit('handleForm', false)
            // commit('handleIntro')
            // console.log(err)
            // commit('handleFormResponse', 'fail')
      })
  },

  // Post score data
  postScore({ commit, state }) {
      commit('handleForm', false)
      commit('handleIntro')
    
    //   this.$axios.post(state.axiosLink + '/solutions-leaderboard/' + state.entry.event_id, state.entry)
    // .then(res => {
    //     this.dispatch('formResponse')
    //     console.log(res)
    // }).catch(err => {
    //     console.log(err)
    //         console.log(err)
    //         // commit('handleFormResponse', 'fail')
    //   })
  },

  // Get CSRF token
  getCSRF({ state }) {
      this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
  },

  // Handle form response
  formResponse({ commit, state }) {
    if (state.isTeam && state.isLeader) {
          commit('handleLeader', false)
          commit('addTeamMember')
    } else if(state.isTeam && !state.isLeader){
          commit('addTeamMember')
    } else {
      commit('handleForm', false)
      state.intro === 1 ? commit('handleIntro') : null
    }
  },

  // Open leaderboard in new window
  openLeaderboard() {
      window.open(window.location.href+'leaderboard', '_blank')
  }
}
