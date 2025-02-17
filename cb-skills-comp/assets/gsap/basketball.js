import gsap from 'gsap'
import Draggable from 'gsap/Draggable'
import InertiaPlugin from 'gsap/InertiaPlugin'
import MotionPathPlugin from 'gsap/MotionPathPlugin'
import drawSVG from 'gsap/DrawSVGPlugin'
import Flip from 'gsap/Flip'
gsap.registerPlugin(Draggable, InertiaPlugin, drawSVG, Flip, MotionPathPlugin)
import { mapState } from 'vuex'

export const basketballGame = {
    computed: { ...mapState(['throws', 'gameStop', 'timeBonus', 'missedBasket', 'hoopPosition']) },
    data() {
        return {
            firstTime: true,
            shotStatus: ''
        }
    },
    methods: {
        setBasketball() {
            gsap.set('.target-area, .hoop-over', {scale: 0.65, x: 0, y: 0, transformOrigin: '50% 50%'})
            gsap.set('.aim-module', { transformOrigin: '50% 50%', opacity: 0 })
            gsap.set('#ball, #ball .meters, #ball .ball', {transformOrigin: '50% 50%'})
            gsap.set('#ball, #ball .meters', { opacity: 0 })
            gsap.set('#ball', { y: '-130%'})
            gsap.set('.aim-module', { top: '-55%', scale: 0.75 })
            gsap.set('.meters', { top: 'auto'})
            gsap.set('#ball #border', { stroke: 'rgba(0,0,0,0.1)', strokeWidth: 28})
            gsap.set('.hoop-over', { opacity: 0})
            gsap.set('.hoop-over, .target-area', { pointerEvents: 'none' })
            gsap.set('.meter:nth-child(1)', { filter: 'drop-shadow(0px 0px 6px rgba(209, 170, 131, 0.8))' })
            gsap.set('.meter:nth-child(2)', { fill: 'rgb(209, 170, 131)' })
            gsap.set('.meter:nth-child(3)', { stroke: 'rgb(209, 170, 131)', drawSVG: '0% 0%' })
            gsap.set('.meter:nth-child(4)', { stroke: 'rgb(209, 170, 131)', drawSVG: '0% 0%' })
            this.$store.commit('setTimeBonus', 30)
            gsap.set('.timer', {flex: 1})
            gsap.set('.timer-wrap span', {color: 'transparent'})
            gsap.set('#timer-bar', {width:'100%'})

            setTimeout(() => this.playBasketball(), 1000)
            // dev
            // gsap.set('.temp',{stroke: 'yellow', strokeWidth: 3})
            // gsap.set('.dev-aim',{outlineColor: 'yellow'})
        },
        nextShot() {
            let pos = this.hoopPosition
            const posCoords = [
                {},
                {x: '-15%', y: '0%', scale: 0.65},
                {x: '0%', y: '-15%', scale: 0.65},
                {x: '15%', y: '0%', scale: 0.65},
                {x: '0%', y: '15%', scale: 0.65},
                {x: '0%', y: '-15%', scale: 0.65} ]

            gsap.to('.target-area, .hoop-over', {x: posCoords[pos].x, y: posCoords[pos].y, scale: posCoords[pos].scale, duration: 0.25, ease: 'expo.out'})

            setTimeout(() => this.$store.commit('setHoopPosition', pos), 500)
        },
        startTimer() {
            console.log('start timer')
            // this.$store.commit('resetTimeBonus')
            this.$store.commit('handleGameStop', false)
            const timerBar = document.querySelector("#timer-bar")
            gsap.to(timerBar, { width: 0, duration: this.timeBonus, ease: "none" })
            this.$store.dispatch('goTimer')
        },
        playBasketball() {
            const tl = gsap.timeline()
            tl.to('.game-module, .aim-module', { opacity: 1, y: 0, duration: 0.5, ease: 'sine' })
              .add(() => showBall())

            const showBall = () => {
            this.$store.commit('handleFreeze', { val: true, time: 3500 })
            const tl = gsap.timeline({ onComplete: () => this.$store.commit('setFirstTime') })
                tl.to('#ball', {opacity: 1, y: 0, duration: 1.5, ease: 'bounce.out'}, '>')
                  .to('#ball .meters', { opacity: 1, ease: 'sine' }, '>')
                  .to('#ball #border', { stroke: this.firstTime ? 'rgba(255, 255, 255, 0.65)' : 'rgba(0, 0, 0, 0.1)', duration: 0.5, repeat: 3, yoyo: true, ease: 'sine' }, '>')
            }
            setTimeout(() => (this.aimBasketball()), 1000)
            setTimeout(() => this.startTimer(), 3000)
            setTimeout(() => this.$store.dispatch('audio/handleAudio', { audioId: 'basketball_start', mode: 'play' }), 1000)
        },
        aimBasketball() {
            const ball = document.querySelector("#ball")
            const hit = document.querySelector("#ball #hit")
            const bounds = document.querySelector("#bounds")
            const timerBar = document.querySelector("#timer-bar")
            const aimPos = document.querySelector(".aim-module")
            const ballPos = document.querySelector("#ball")
            const aimTarget = document.querySelector('#basketBoard').getBoundingClientRect()
            const allTargets = ['#target1', '#target3A', '#target3B', '#target3C']
            const getPostion = () => MotionPathPlugin.getRelativePosition(aimPos, ballPos, [0.5,0.5], [0.5,0.5])
            let isHit // stop iteration
            let aim

            // outside draggable function / this scope
            const throws = () => this.$store.commit('setThrows')
            const gameStop = () => (
                // this.$store.commit('handleGameStop', true),
                
                this.$store.commit('setFreeze', true)
                // gsap.killTweensOf('#timer-bar')
            )
            const scoreIt = (val) => (this.$store.commit('setBasketballScore', val))
            const handleShot = (val) => (this.shotStatus = val)
            const nextShot = () => (this.nextShot())
            const setMissed = (val) => this.$store.commit('setMissedBasket', val)
            let aimExit

            const resetMiss = () => {
                const tl = gsap.timeline()
                tl.to('#ball, #ball .meters', { opacity: 0, duration: 0.25, ease: 'sine' })
                  .to('.aim-module', {zIndex: 999, duration: 0}, '>')
                  .to('#ball', {x: '-100%', y: 0, rotation: 0, scale: 1, duration: 0}, '>')
                  .to('#ball .ball, #ball .meters', {rotation: 0, duration: 0}, '>')
                  .to('#ball', { x: 0, opacity: 1, duration: 1.5, rotate: '+=360deg', ease: 'bounce.out' }, '> + 0.25')
                  .to('#ball .meters', { opacity: 1, ease: 'sine' }, '> +0.25')
                  .add(() =>  this.$store.commit('setFreeze', false))
            }
            const update = () => {
                gsap.set('.hoop-over', { opacity: 0})
                aim = {x: 0, y: 0}
                setTimeout(() => {
                    this.missedBasket && gsap.set('.aim-module', {zIndex: 8})
                    this.missedBasket && resetMiss()
                }, 500)
                setTimeout(() => handleShot('') , 1500)
            }
            const hitUpdate = (hitTarget) => {
                let hitNum = hitTarget.includes('1') ? 1 : hitTarget.includes('2') ? 2 : 3
                let hitAlph = hitTarget.includes('A') ? 'A' : hitTarget.includes('B') ? 'B' : hitTarget.includes('C') ? 'C' : ''
                let hitScore = hitNum === 1 ? 20 : 0
                let hitFeedback = hitNum === 1 ? `Nice Shot!` : 'Missed!'
                let hitColor = hitNum === 1 ? 'rgba(100, 190, 19, 0.75)' : 'rgba(230, 48, 16, 0.75)'
                let isBasket = false
                const handleBasketballAudio = (audioId) => this.$store.dispatch('audio/handleAudio', { audioId: audioId, mode: 'play' })
                scoreIt(hitScore)
                handleShot(hitFeedback)
                setMissed(false)
                if(hitTarget.includes('1')) {
                // show hoop in front of ball
                    gsap.to('.hoop-over', { opacity: 1, duration: 0.25, delay: 0.25})
                    isBasket = true
                } 
                // show hit
                // gsap.to(`#box${hitNum}bg`, { fill: hitColor, duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                // gsap.to(`#box${hitNum}bg`, { opacity: 0.65, duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                // motion path to hoop / down / bounce
                const tl = gsap.timeline({onComplete: () => setMissed(true)}) 
                // gsap.to('.meters', { opacity: 0, duration: 0.25, ease: 'sine' })
                if(hitNum === 1) {
                    gsap.to(`#box1bg`, { fill: hitColor, duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                    gsap.to(`#box1bg`, { opacity: 0.65, duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                    tl.to('#ball', {
                        duration: 0.5, 
                        delay: 0.25,
                        ease: 'circ.out',
                        motionPath: {
                            path: `#score${hitNum}${hitAlph}`,
                            align: `#score${hitNum}${hitAlph}`,
                            alignOrigin: [0.5, 0.5]
                        }})
                      .to('#ball', { y: 0, duration: 1.5, ease: 'bounce.out' }, '>')
                      .to('#ball', { scale: 1, ease: 'sine', duration: 1 }, '> -1')
                      .to(aimPos, { x: isBasket && this.hoopPosition % 2 !== 0 ? 0 : `+=${getPostion().x}`, duration: 0, duration: 0.25 }, '>')
                      .to('#ball', { x: 0, duration: 0.25 }, '<')
                      .to('#ball', { rotation: 0, duration: 0}, '<')
                      .to("#ball .meters", {rotation: 0, duration: 0 }, '<')
                      .to('#ball .meters', { opacity: 1, ease: 'sine', duration: 0.5 }, '>')
                      .add(() => nextShot(), '<')
                      .add(() =>  this.$store.commit('setFreeze', false))
                    isHit = true
                    handleBasketballAudio('basketball_make')
                } else if(hitNum !== 1 && !isHit) {
                    gsap.to(`#box3bg`, { fill: hitColor, duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                    gsap.to(`#box3bg`, { opacity: 0.65, duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                    tl.to('#ball', { y: 0, duration: 1.5, delay: 0.25, ease: 'bounce.out' }, '>')
                      .to('#ball', { scale: 1, ease: 'sine', duration: 1 }, '> -1')
                      .to(aimPos, { x: isBasket && this.hoopPosition % 2 !== 0 ? 0 : `+=${getPostion().x}`, duration: 0, duration: 0.25 }, '>')
                      .to('#ball', { x: 0, duration: 0.25 }, '<')
                      .to('#ball', { rotation: 0, duration: 0}, '<')
                      .to("#ball .meters", {rotation: 0, duration: 0 }, '<')
                      .to('#ball .meters', { opacity: 1, ease: 'sine', duration: 0.5 }, '>')
                      .add(() => nextShot(), '<')
                      .add(() =>  this.$store.commit('setFreeze', false))
                    isHit = true
                    handleBasketballAudio('basketball_miss')
                }

            }
            
            Draggable.create('#ball', {
                type: "x,y",
                edgeResistance: 0.65,
                bounds: bounds,
                onDrag() {
                    aim = { x: (this.x *= -1) * 4, y: (this.y *= -1) }
                    aimExit = `x:${aim.y * 4} y: ${aim.y}`
                    // dev aim dot
                    gsap.to('.dev-aim', { x: aim.x / 3, y: aim.y })
                    // rotate 
                    gsap.to('#ball .meters', { rotation: aim.x / 20, ease: 'expo' })
                    gsap.to('#ball .ball', { rotation: aim.x / 20 * -1, ease: 'expo' })
                    // draw path  / meters
                    let a = (this.y / 2 * -1) < 100 ? (this.y / 2 * -1) : 100
                    gsap.to('.meter:nth-child(3)', { drawSVG: `${a}%` })
                    gsap.to('.meter:nth-child(4)', { drawSVG: `${a}%` })
                },
                onRelease() {
                    const targetY = (aimTarget.y * 2 * -1) * 4
                    const aimY = aim.y * -1 <= -400 ? (aim.y * 4) : -1400
                    const scale = aimY * -1 >= 800 ? 0.6 : aimY * -1 >= 700 ? 0.7 : aimY * -1 >= 450 ? 0.8 : 0.8
                    throws()
                    gameStop()
                    console.log(aimExit, aimY)
                    // reset draw path
                    gsap.to('.meter:nth-child(3)', { drawSVG: '0% 0%', duration: 0.5, ease: 'power4' })
                    gsap.to('.meter:nth-child(4)', { drawSVG: '0% 0%', duration: 0.5, ease: 'power4' })
                    gsap.to('.dev-aim', { x: 0, y: 0, ease: 'power4', delay: 1 })
                    //
                    const tl2 = gsap.timeline({
                        onUpdate: () => {
                            checkHit()
                            update()
                        }
                    })
                    // throw ball
                    tl2.to(ball, { x: aim.x, y: aimY, duration: 0.35, ease: 'circ.out' })
                       .to(ball, { scale: scale, duration: 0.5}, '-=0.5')
                       .to('#ball .meters', { opacity: 0, duration: 0 }, '<')

                    // gsap.to(timerBar, {width:'100%', duration: 1, delay:1, ease: "none" })

                    function checkHit() {
                        allTargets.forEach((target) => {
                            let percent = target.includes('1') ? '30%' : '20%'
                            if (Draggable.hitTest(hit, target, percent) && !isHit) {
                                hitUpdate(target)
                                tl2.pause()
                            }
                        })
                        // reset iteration
                        isHit = false
                    }
                }
            })
        }
    }
}