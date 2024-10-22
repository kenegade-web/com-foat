import data from '@/content/index.yml'
import dummy from '@/content/dummy.yml'
export const state = () => ({
    data,
    dummy,
    view: 'game',
    animate: '',
    modal: false,
    dock: 'false',
    intro: 1,
    outro: false,
    carl: 0,
    note: 0,
    room: 1,
    combo: false,
    isTeam: false,
    isLeader: true,
    addTeam: false,
    teamMembers: [],
    teamLeader:{},
    current: '',
    complete: [0,0,0,0,0,0,0],
    roomWin: 0,
    isRestart: false,
    clearChecks: false,
    matchRight: [0],
    pickRight: [0],
    kioskRight: [0],
    officeRight: 0,
    mapRight: [0],
    firstMatch: 0,
    form: false,
    formResponse: '',
    prevMatch: 0,
    wonPhone: false,
    wonMatch: false,
    wonPick: false,
    wonKiosk: false,
    wonOffice: false,
    wonMap: false,
    isOffice: false,
    metaGameOpen: false,
    wrongPhone: false,
    mapIntro: false,
    mapSelect: 0,
    mapDetail: false,
    lastMinute: false,
    lastSecond: false,
    result: '',
    boardSize: {},
    modalSize: {},
    dismissRound: false,
    videoWatched: [],
    //
    freeze: false,
    leaderboard: [],
    boardScroll: false,
    showLeaderboard: false,
    sortMetric:'time_3_raw',
    time: '',
    timeRaw: '',
    timerGo: false,
    timeStopped: false,
    timeRestart: false,
    timerReset: false,
    leaderVersion:'singleResults',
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
    // axiosLink: 'http://api.monkeys.test',
    axiosLink: 'https://game-api.xcentercentral.com'
    // axiosLink: 'https://games.renegadecommunications.com/game-api/public',
})

export const getters = {
    tasks: state => state.data.tasks[`room${state.room}`],
    taskData: state => state.data.questions[`room${state.room}`],
    introData: state => state.data.intro[`room${state.room}`],
    outroData: state => state.data.results[`room${state.room}`],
    finishData: state => state.data.results.finish,
    modalData: state => state.room === 1
        ? ['smartboard', 'computer', 'fax', 'phone', 'keyboard', 'light', 'printer', 'trash', 'postit', 'poster']
        : state.room === 2 && !state.isOffice
        ? ['kiosk', 'tv', 'table', 'sign', 'desk', 'light', 'pillow', 'remote']
        : ['cell', 'laptop', 'note', 'tent', 'monitor']
}

export const mutations = {

    handleView(state) {
        switch (state.view) {
            case 'game':
                state.intro = 0
                state.animate = 'intro'
                setTimeout(() => this.commit('handleTimer'), 1500)
                break
        }
    },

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
        state.pickRight = [0]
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
        state.pickRight = [0]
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

    handleIsRestart() {
        state.isRestart = !state.isRestart
    },

    handleAnimate(state, val) {
        state.animate = val
    },

    handleWatched(state, val) {
        state.videoWatched = [...state.videoWatched, val]
    },

    handleModal(state) {
        state.modal = !state.modal
    },

    handleIntro(state) {
        state.intro++
    },

    handleRoom(state, val) {
        state.room = val
    },

    handleTV(state) {
        state.complete[1] = 1
    },

    handleMetaGame(state) {
        state.metaGameOpen = !state.metaGameOpen
    },

    handleCurrent(state, val) {
        state.modal = true
        state.current = val
        state.animate = 'modal'
    },

    handleComplete(state, val) {
        if(state.room === 1) {
            state.current === 1 && (state.complete[1] = 1, state.animate = 'check')
            state.current === 2 && val === 'correct' && (state.complete[2] = 1)
            state.current === 3 && val === 'correct' && (state.complete[3] = 1)
            state.current === 4 && val === 'correct' && (state.complete[4] = 1)
            state.current === 5 && state.complete[1] && (state.complete[5] = 1, state.animate = 'check')
            state.current === 6 && (state.complete[6] = 1, state.animate = 'checkLight')
            state.current === 7 && (state.complete[7] = 1)
            state.current === 9 && state.carl < 6 && state.modal && state.carl++
            state.complete.length === 8 && state.complete.reduceRight((a, b) => a + b) === 7 && setTimeout(() => {
                this.commit('handleDismissRound', true)
            }, 1000)
        }
        if(state.room === 2) {
            state.current === 1 && val === 'correct' && (state.complete[3] = 1)
            state.current === 2 && state.complete[7] && (state.complete[1] = 1, state.animate = 'check')
            state.current === 3 && (state.complete[2] = 1, state.animate = 'check')
            state.current === 4 && val === 'correct' && (state.complete[4] = 1)
            state.current === 8 && state.videoWatched.includes(1) && (state.complete[7] = 1)
            state.current === 10 && state.videoWatched.includes(2) && (state.complete[5] = 1)
            state.current === 11 && state.note < 6 && state.modal && state.note++
            state.current === 13 && val === 2 && (state.complete[6] = 1)
            state.complete.length === 8 && state.complete.reduceRight((a, b) => a + b) === 7 && setTimeout(() => {
                this.commit('handleDismissRound', true)
            }, 1000)
        }
    },

    setBoardSize(state, payload) {
        state.boardSize = {width: payload[0] + 'px', height: payload[1] + 'px'}
        state.modalSize = {width: (payload[0] - 50) + 'px', height: (payload[1] - 50) + 'px'}
    },

    handleMatch(state, val) {
        state.firstMatch === 0
        ? (state.firstMatch = +val.target.dataset.match, state.prevMatch = val.target)
        : state.firstMatch === +val.target.dataset.match
            ? (state.matchRight = [+val.target.dataset.match, ...state.matchRight],
                (state.firstMatch = 0))
            : state.firstMatch = 0

            const all = [0,1,2,3,4,5]
            all.every(el => state.matchRight.includes(el)) && (state.wonMatch = true)
    },

    handleOffice(state,) {
        state.wonOffice = true
    },

    handleOfficeRight(state) {
        state.officeRight < 2 && state.officeRight++
    },

    handleDismissRound(state, val) {
        state.dismissRound = val
    },

    handleEnd(state) {
        state.result = 'win',
        state.outro = true,
        state.animate = 'outro'
        state.roomWin = state.room
    },

    handleNextRoom(state) {
        state.room = state.room === 1 ? 2 : 1
        state.result = ''
        state.outro = false
        state.animate = 'intro'
        state.complete = [0,0,0,0,0,0,0]
        state.current = ''
        state.modal = false
        state.lastMinute = false
        state.lastSecond = false
        state.timerStopped = false
        state.timerFirstGo = true
        state.timerGo = false
        state.timerReset = true
        state.clearChecks = true
        state.intro = 3
        state.combo = true
    },

    handlePick(state, val) {
        state.pickRight.includes(+val.currentTarget.dataset.pick)
            ? (state.pickRight.splice(state.pickRight.indexOf(+val.currentTarget.dataset.pick), 1))
            : state.pickRight = [+val.currentTarget.dataset.pick, ...state.pickRight]

            state.pickRight.reduceRight((a, b) => a + b) === 15 && state.pickRight.length === 6 && (state.wonPick = true)
    },

    handlePhone(state, val) {
        val ? state.wrongPhone = true : state.wonPhone = true
    },

    setKiosk(state) {
        state.wonKiosk = true
    },

    setMap(state) {
        state.wonMap = true
    },

    setOffice(state, val) {
        state.isOffice = val
        val ? (state.animate = 'officeIn') : (state.animate = 'officeOut')

    },

    setMapIntro(state) {
        !state.mapIntro && (state.mapIntro = true)
    },

    handleMapDetail(state) {
        state.mapDetail = !state.mapDetail
    },

    handleKiosk(state, val) {
        state.kioskRight.includes(+val.currentTarget.dataset.pick)
            ? (state.kioskRight.splice(state.kioskRight.indexOf(+val.currentTarget.dataset.pick), 1))
            : state.kioskRight = [+val.currentTarget.dataset.pick, ...state.kioskRight]

            const active = document.querySelectorAll('#pick.active')
            const all = [0,1,2,3]
            all.every(el => state.kioskRight.includes(el)) && state.kioskRight.length === 4 && (
                active.forEach((el) => el.classList.add('right')),
                this.commit('handleFreeze', { val: true, time: 1500 }),
                setTimeout(() => this.commit('setKiosk'), 1500)
                )
    },

    handleMap(state, val) {
        state.mapSelect = +val.currentTarget.dataset.pick - 1
        state.mapRight.includes(+val.currentTarget.dataset.pick)
            ? (state.kioskRight.splice(state.mapRight.indexOf(+val.currentTarget.dataset.pick), 1))
            : state.mapRight = [+val.currentTarget.dataset.pick, ...state.mapRight]
    },

    preloadImages(state, val) {
        // let dir = process.env.NODE_ENV === "production" ? '/solutions-explorer/game/img/' : '/img/'
        let dir = process.env.NODE_ENV === "production" ? '/solutions-explorer/escape/img/spooky/' : '/img/spooky/'
        let imgs = []
        val.forEach(img => (imgs = [...imgs, `${dir}${img}`]))
        imgs.forEach(path => (new Image().src = path))
    },

    handlePlayers(state, val) {
      state.isTeam = val > 1 ?? true
      val > 1 ? sessionStorage.setItem('team', true) : sessionStorage.setItem('team', false)
      state.entry.event_id = state.isTeam ? 'solutions-group' : 'solutions-single'
    },

    handleLeader(state, val) {
        state.teamLeader = Object.assign({}, state.entry)
        state.isLeader = val
    },

    addTeamMember(state) {
      let tempEntry = Object.assign({}, state.entry)
      state.teamMembers.push(tempEntry)
    },
    handleForm(state, val) {
      state.form = val
    },
    handleEntry(state, payload) {
      state.entry.display_name = payload.display_name
      state.entry.email = payload.email
    },
    resetEntry(state) {
      state.entry.display_name = state.teamLeader.display_name
      state.entry.email = state.teamLeader.email
    },

    handleTimer(state) {
      this.commit('timerFirstGo')
    },

    lastMinute(state) {
      state.lastMinute = true
    },

    lastSecond(state) {
          state.lastSecond = true
    },

    stopTimerFail(state) {
        state.timeStopped = true
        state.result = 'lose',
        state.outro = true,
        state.animate = 'outro'
   },

    stopTimerWin(state) {
        state.timerGo = false
    },

    pauseTimer(state) {
        state.timerGo = !state.timerGo
    },

    timerFirstGo(state) {
        state.timerGo = !state.timerGo, state.started = true
    },

    setFreeze(state, val) {
        state.freeze = val
    },

    handleFreeze(state, { val, time }) {
        state.freeze = val
        setTimeout(() => this.commit('setFreeze', !val), time)
    },

    setComboTime(state, val) {
      state.entry.time_3 = val
    },

    setEntryTime(state, payload) {
      console.log(`room ${state.room} time ${payload.time}`)
      //
      state.room == 1 ? (
        state.entry.time_1 = payload.time,
        state.entry.time_1_raw = payload.timeRaw
      ) : (
        state.entry.time_2 = payload.time,
        state.entry.time_2_raw = payload.timeRaw
        )

        if (state.combo) {
          state.entry.time_3_raw = (state.entry.time_1_raw + state.entry.time_2_raw)
        // state.combo = true
          this.dispatch('convertComboTime')
      }
      this.dispatch('postScore')
      state.timeStopped = false
      //
      console.log(`state entry - time1 ${state.entry.time_1} - time2 ${state.entry.time_2} - time3 ${state.entry.time_3} `)
    },

    setLeaderboard(state, payload) {
      state.leaderboard = JSON.parse(JSON.stringify(payload))
    },
    sortLeaderboard(state, payload) {
      state.sortMetric = payload.sortMetric
      state.sortedLeaderboard =  payload.leaderboardData.sort((a, b) => { return a[payload.sortMetric] - b[payload.sortMetric]})
    },

    setLeaderVersion(state, payload) {
      state.leaderVersion = payload
    },

    startBoardScroll(state) {
        state.boardScroll = true
        console.log('start')
    },

    setUser(state, payload, commit) {
        state.entry.team_name = payload.team_name !== '' ? payload.team_name : ''
        state.entry.display_name = payload.display_name
        state.entry.email = payload.email
        state.isLeader ? this.dispatch('postScore', state.entry) : this.commit('addTeamMember')
        // state.form = false
    },

    setTeam(state) {
        this.dispatch('postTeam')
        // state.form = false
    },

    handleFormResponse(state, val) {
        val === 'success' ?
            state.formResponse = state.data.form.formResponse :
            state.formResponse = 'Something went wrong.<br>Please try again.'
    },

    GA_DATAHANDLE(state, payload) {
        // state.gaData.category = payload.category
        // state.gaData.question = payload.question
        // state.gaData.choice = payload.choice
       gtag('event', 'room_click', {
        'category': 'myAppName',
        'screen_name': 'Home'
      });
        // console.log(state.gaData.event)
    },

    GA_RESULTSET(state) {
        state.gaResult.numCorrect = state.correct.length
        state.correct.length === 15 ? state.gaResult.winLose = 1 : state.gaResult.winLose = 0
        this.commit('GA_STARTENDDATAPUSH', 'end')
    },

    GA_STARTENDDATAPUSH(state, val) {
        // val == 'start' ? window.dataLayer.push(state.gaStart) : window.dataLayer.push(state.gaResult)
        // console.log(val === 'end' && state.gaResult)
    }
}
export const actions = {

  setPlayersAndForm({ commit }, val) {
    commit('handlePlayers', val)
    commit('handleForm', true)
  },

  pushData: ({ commit }) => {
      commit('GA_DATAPUSH')
  },
  getLeaderboard({ commit, state }) {
      this.$axios.get(state.axiosLink + '/solutions-leaderboard')
          .then(res => {
              commit('setLeaderboard', res.data)
          }).catch(err => console.log(err))
  },
  convertComboTime({ commit , state}) {
      let milliseconds = Math.floor((state.entry.time_3_raw / 10) % 100);
      let seconds = Math.floor((state.entry.time_3_raw / 1000) % 60);
      let minutes = Math.floor((state.entry.time_3_raw / 1000 / 60) % 60);
      let totalTime= minutes + ":" + seconds + ":" + milliseconds
      commit('setComboTime', totalTime)
  },
  endRound({ commit, state }) {
    this.commit('handleEnd')
    commit('stopTimerWin')
  },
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
        // commit('handleFormResponse', 'fail')
      })
  },
    postScore({ commit, state }) {
    this.$axios.post(state.axiosLink + '/solutions-leaderboard/' + state.entry.event_id, state.entry)
      .then(res => {
        this.dispatch('formResponse')
        console.log(res)

      }).catch(err => {
        // this.dispatch('formResponse')
        console.log(err)
            // commit('handleForm', false)`
            // commit('handleIntro')
            // console.log(err)
            // commit('handleFormResponse', 'fail')
      })
  },
  getCSRF({ state }) {
      this.$axios.get(state.axiosLink + '/sanctum/csrf-cookie')
  },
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
  openLeaderboard() {
      window.open(window.location.href+'leaderboard', '_blank')
  }
}
