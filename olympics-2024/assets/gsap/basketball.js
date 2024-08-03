import gsap from 'gsap'
import Draggable from 'gsap/Draggable'
import InertiaPlugin from 'gsap/InertiaPlugin'
import MotionPathPlugin from 'gsap/MotionPathPlugin'
import drawSVG from 'gsap/DrawSVGPlugin'
import Flip from 'gsap/Flip'
gsap.registerPlugin(Draggable, InertiaPlugin, drawSVG, Flip, MotionPathPlugin)
import { mapState } from 'vuex'

export const basketballGame = {
    computed: { ...mapState(['throws', 'gameStop', 'missedBasket']) },
    data() {
        return {
            firstTime: true,
            goalStatus: 'stand',
            shotStatus: 'GOOOAAALLL!!!'
        }
    },
    methods: {
        setBasketball() {
            gsap.set('.hoop-over, .target-area', { pointerEvents: 'none' })
            gsap.set('#ball, .meters, .aim-module', { opacity: 0 })
            gsap.set('#ball', { y: '-130%', transformOrigin: '50% 50%'})
            gsap.set('.hoop-over', { opacity: 0})
            gsap.set('#ball #border', { stroke: 'rgba(0,0,0,0.1)', strokeWidth: 22})
            gsap.set('.meter:nth-child(1)', { filter: 'drop-shadow(0px 0px 6px rgba(209, 170, 131, 0.8))' })
            gsap.set('.meter:nth-child(2)', { fill: 'rgb(209, 170, 131)' })
            gsap.set('.meter:nth-child(3)', { stroke: 'rgb(209, 170, 131)', drawSVG: '0% 0%' })
            gsap.set('.meter:nth-child(4)', { stroke: 'rgb(209, 170, 131)', drawSVG: '0% 0%' })
            setTimeout(() => this.playBasketball(), 1000)

            // gsap.set('.temp',{stroke: 'yellow', strokeWidth: 3})
            // gsap.set('.dev-aim',{outlineColor: 'yellow'})
        },

        playMotion(val) {
            console.log(val)
            const boardPath = document.querySelector('#motion')
            
            const tl = gsap.timeline({paused: true})
            tl.to('.target-area, .hoop-over', {
                duration: 2, 
                delay: 1,
                ease: 'none',
                repeat: -1,
                motionPath: {
                  path: boardPath,
                  align: boardPath,
                  alignOrigin: [0.5, 0.5]
            }})

            val === 'pause' && gsap.killTweensOf('.target-area, .hoop-over')
            val === 'play' && tl.play()
        },

        playBasketball() {
            this.$store.commit('handleFreeze', { val: true, time: 3000 })

            const tl = gsap.timeline()
            tl.to('.game-module, .aim-module', { opacity: 1, y: 0, duration: 0.5, ease: 'sine' })
              .add(() => showBall())

            const showBall = () => {
                const tl = gsap.timeline({ onComplete: () => this.$store.commit('setFirstTime') })
                tl.to('#ball', {opacity: 1, y: 0, duration: 2, ease: 'bounce.out'}, '>')
                  .to('.meters', { opacity: 1, ease: 'sine' }, '>')
                  .to('#ball #border', { stroke: this.firstTime ? 'rgba(238, 193, 64, 1)' : 'rgba(0,0,0,.1)', duration: 0.25, repeat: 3, yoyo: true, ease: 'sine.inOut' }, '>')
            }

            setTimeout(() => (this.aimBasketball()), 1000)
            setTimeout(() => (this.playMotion('play')), 1000)
            // start timer
        },

        aimBasketball() {
            const ball = document.querySelector("#ball")
            const hit = document.querySelector("#ball #hit")
            const bounds = document.querySelector("#bounds")
            const aimTarget = document.querySelector('#box3').getBoundingClientRect()
            const allTargets = ['#target1', '#target2A', '#target2B', '#target2C', '#target3A', '#target3B', '#target3C']
            let isHit = false // stop iteration
            let aim

            // outside draggable function / this scope
            const throws = () => this.$store.commit('setThrows')
            const gameStop = () => (this.$store.commit('handleGameStop', true))
            const scoreIt = (val) => (this.$store.commit('setRoundScore', val))
            const startMotion = () => this.playMotion('play')
            const stopMotion = () => this.playMotion('pause')
            const setMissed = (val) => this.$store.commit('setMissedBasket', val)
            let aimExit

            const resetMiss = () => {
                const tl = gsap.timeline()
                tl.to(ball, { opacity: 0, duration: 0.25, ease: 'sine' })
                  .to('.aim-module', {zIndex: 999, duration: 0}, '>')
                  .to(ball, {x: '-100%', y: 0, scale: 1, duration: 0}, '>')
                  .to(ball, { x: 0, opacity: 1, duration: 1.5, rotate: '+=360deg', ease: 'bounce.out' }, '> + 0.25')
            }


            const update = () => {
                this.$store.commit('handleFreeze', { val: true, time: 2000 })
                gsap.set('.hoop-over', { opacity: 0})
                setTimeout(() => {
                    this.missedBasket && gsap.set('.aim-module', {zIndex: 8})
                }, 500)
                setTimeout(() => {
                    this.missedBasket && resetMiss()
                }, 1000)
            }
            
            Draggable.create(ball, {
                type: "x,y",
                edgeResistance: 0.65,
                bounds: bounds,
                onDrag() {
                    aim = { x: (this.x *= -1) * 2, y: (this.y *= -1) }
                    aimExit = `x:${aim.y * 3} y: ${aim.y}`
                    // dev aim dot
                    gsap.to('.dev-aim', { x: aim.x, y: aim.y })
                    // rotate 
                    gsap.to('.meters', { rotation: aim.x / 9.333, ease: 'expo' })
                    // draw path  / meters
                    let a = (this.y / 2 * -1) < 100 ? (this.y / 2 * -1) : 100
                    gsap.to('.meter:nth-child(3)', { drawSVG: `${a}%` })
                    gsap.to('.meter:nth-child(4)', { drawSVG: `${a}%` })
                },

                onRelease() {
                    const targetY = (aimTarget.y * 2 * -1) * 3
                    const aimY = aim.y * 3
                    const scale = aimY * -1 >= 800 ? 0.6 : aimY * -1 >= 700 ? 0.7 : aimY * -1 >= 450 ? 0.8 : 0.8
                    throws()
                    gameStop()

                    console.log(aimExit)

                    // reset draw path
                    gsap.to('.meter:nth-child(3)', { drawSVG: '0% 0%', duration: 0.5, ease: 'power4' })
                    gsap.to('.meter:nth-child(4)', { drawSVG: '0% 0%', duration: 0.5, ease: 'power4' })

                    // reset rotate
                    gsap.to('.meters', { rotation: 0, ease: 'power4', delay: 1 })
                    gsap.to('.dev-aim', { x: 0, y: 0, ease: 'power4', delay: 1 })

                    const tl2 = gsap.timeline({
                        onUpdate: () => {
                            checkHit()
                            update()
                        }
                    })

                    // throw ball
                    tl2.to(ball, { x: aim.x, y: aimY, duration: 0.35, ease: 'circ.out' })
                       .to(ball, { scale: scale, duration: 0.5 }, '-=0.5')

                    function checkHit() {
                        // iterate all targets
                        allTargets.forEach((target) => {
                            // target 1
                            if(target.includes('1') && !isHit) {
                                if (Draggable.hitTest(hit, target, '40%')) {
                                    scoreIt(25)
                                    console.log(`hit:${target} point:${25}`)
                                    isHit = true
                                    setMissed(false)
                                    tl2.pause()
                                    stopMotion()

                                    // show hoop in front of ball
                                    gsap.to('.hoop-over', { opacity: 1, duration: 0.25, delay: 0.25})
                                    // show hit
                                    gsap.to('#box1bg', { fill: 'rgba(78, 163, 21, 0.75)', duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                                    gsap.to('#box1', { opacity:0.65, duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                                    // motiion path to hoop / down / bounce
                                    const tl = gsap.timeline({onComplete: () => setMissed(true)}) 
                                    tl.to(ball, {
                                        duration: 0.5, 
                                        delay: 0.25,
                                        ease: 'circ.out',
                                        motionPath: {
                                          path: '#score1',
                                          align: '#score1',
                                          alignOrigin: [0.5, 0.5]
                                        }})
                                      .to(ball, { y: 0, transformOrigin: '50% 50%', duration: 2.5, ease: 'bounce.out' }, '>')
                                      .to(ball, { x: 0, duration: 2, ease: 'bounce.out' }, '> -1.5')
                                      .to(ball, { scale: 1, ease: 'sine', duration: 1 }, '< -0.5')
                                      .add(() => startMotion(), '> -1')
                                }
                            }
                            // targets 2
                            else if(target.includes('2') && !isHit) {
                                if (Draggable.hitTest(hit, target, '45%')) {
                                    scoreIt(15)
                                    console.log(`hit:${target} point:${15}`)
                                    isHit = true
                                    setMissed(false)
                                    tl2.pause()
                                    stopMotion()

                                    // show hoop in front of ball
                                    gsap.to('.hoop-over', { opacity: 1, duration: 0.25, delay: 0.25})
                                    // show hit
                                    gsap.to('#box2bg', { fill: 'rgba(241, 160, 8, 0.75)', duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                                    gsap.to('#box2', { opacity:0.65, duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                                    // motiion path to hoop / down / bounce
                                    const tl = gsap.timeline({onComplete: () => setMissed(true)}) 
                                    tl.to(ball, {
                                        duration: 0.5, 
                                        delay: 0.25,
                                        ease: 'circ.out',
                                        motionPath: {
                                          path: `#score2${target.slice(-1)}`,
                                          align: `#score2${target.slice(-1)}`,
                                          alignOrigin: [0.5, 0.5]
                                        }})
                                      .to(ball, { y: 0, transformOrigin: '50% 50%', duration: 2.5, ease: 'bounce.out' }, '>')
                                      .to(ball, { x: 0, duration: 2, ease: 'bounce.out' }, '> -1.5')
                                      .to(ball, { scale: 1, ease: 'sine', duration: 1 }, '< -0.5')
                                      .add(() => startMotion(), '> -1')
                                }
                            }
                            // targets 3
                            else if(target.includes('3') && !isHit) {
                                if (Draggable.hitTest(hit, target, '50%')) {
                                    scoreIt(5)
                                    console.log(`hit:${target} point:${5}`)
                                    isHit = true
                                    setMissed(false)
                                    tl2.pause()
                                    stopMotion()

                                    // show hoop in front of ball
                                    gsap.to('.hoop-over', { opacity: 1, duration: 0.25, delay: 0.25})
                                    // show hit
                                    gsap.to('#box3bg', { fill: 'rgba(230, 48, 16, 0.75)', duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                                    gsap.to('#box3', { opacity:0.65, duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                                    // motiion path to hoop / down / bounce
                                    const tl = gsap.timeline({onComplete: () => setMissed(true)}) 
                                    tl.to(ball, {
                                        duration: 0.5, 
                                        delay: 0.25,
                                        ease: 'circ.out',
                                        motionPath: {
                                            path: `#score3${target.slice(-1)}`,
                                            align: `#score3${target.slice(-1)}`,
                                          alignOrigin: [0.5, 0.5]
                                        }})
                                        .to(ball, { y: 0, transformOrigin: '50% 50%', duration: 2.5, ease: 'bounce.out' }, '>')
                                        .to(ball, { x: 0, duration: 2, ease: 'bounce.out' }, '> -1.5')
                                        .to(ball, { scale: 1, ease: 'sine', duration: 1 }, '< -0.5')
                                        .add(() => startMotion(), '> -1')
                                }
                            }
                        })
                        // reset iteration
                        isHit = false
                    }
                },
            })
        }
    },
}