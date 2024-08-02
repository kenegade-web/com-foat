import gsap from 'gsap'
import Draggable from 'gsap/Draggable'
import InertiaPlugin from 'gsap/InertiaPlugin'
import MotionPathPlugin from 'gsap/MotionPathPlugin'
import drawSVG from 'gsap/DrawSVGPlugin'
import Flip from 'gsap/Flip'
gsap.registerPlugin(Draggable, InertiaPlugin, drawSVG, Flip, MotionPathPlugin)
import { mapState } from 'vuex'

export const basketballGame = {
    computed: { ...mapState(['throws', 'gameStop']) },
    data() {
        return {
            firstTime: true,
            goalStatus: 'stand',
            shotStatus: 'GOOOAAALLL!!!'
        }
    },
    methods: {
        setBasketball() {
            gsap.set('#ball, .meters, .aim-module', { opacity: 0 })
            gsap.set('#ball', { y: '-130%', transformOrigin: '50% 50%'})
            gsap.set('.hoop-over', { opacity: 0})
            gsap.set('#ball #border', { stroke: 'rgba(0,0,0,0.1)', strokeWidth: 22})
            gsap.set('.meter:nth-child(1)', { filter: 'drop-shadow(0px 0px 6px rgba(209, 170, 131, 0.8))' })
            gsap.set('.meter:nth-child(2)', { fill: 'rgb(209, 170, 131)' })
            gsap.set('.meter:nth-child(3)', { stroke: 'rgb(209, 170, 131)', drawSVG: '0% 0%' })
            gsap.set('.meter:nth-child(4)', { stroke: 'rgb(209, 170, 131)', drawSVG: '0% 0%' })
            setTimeout(() => this.playBasketball(), 1000)
            // temp
            gsap.set('.temp',{stroke: 'yellow'})
        },

        playBasketball() {
            this.$store.commit('handleFreeze', { val: true, time: 3000 })

            const tl = gsap.timeline()
            tl.to('.game-module, .aim-module', { opacity: 1, y: 0, duration: 0.5, ease: 'sine' })
              .add(() => showBall())
            // .add(() => this.playKeeper(), '+=1')

            const showBall = () => {
                const tl = gsap.timeline({ onComplete: () => this.$store.commit('setFirstTime') })
                tl.to('#ball', {opacity: 1, y: 0, duration: 2, ease: 'bounce.out'}, '>')
                  .to('.meters', { opacity: 1, ease: 'sine' }, '>')
                  .to('#ball #border', { stroke: this.firstTime ? 'rgba(238, 193, 64, 1)' : 'rgba(0,0,0,.1)', duration: 0.25, repeat: 3, yoyo: true, ease: 'sine.inOut' }, '>')
            }
            //
            setTimeout(() => (this.aimBasketball()), 1000)
            setTimeout(() => this.startTimer(), 2000)
        },
        startTimer() {
            console.log('start timer')
            this.$store.commit('resetTimeBonus')
            this.$store.commit('handleGameStop', false)
            const timerBar = document.querySelector("#timer-bar")
            gsap.fromTo(timerBar, { width: '100%' }, { width: 0, duration: 10, ease: "none" })
            this.$store.dispatch('goTimer')
        },

        aimBasketball() {

            const ball = document.querySelector("#ball")
            const hit = document.querySelector("#ball #hit")
            const bounds = document.querySelector("#bounds")
            const timerBar = document.querySelector("#timer-bar")
            const aimTarget = document.querySelector('#box3').getBoundingClientRect()
            const hoop = document.querySelector('#box1')
            const pos = () => MotionPathPlugin.getRelativePosition(ball, hoop, [0.5, 0.5], [0.5, 0.5])
            const allTargets = ['#target1', '#target2A', '#target2B', '#target2C', '#target3A', '#target3B', '#target3C']
            let isHit = false // stop iteration
            let aim

            const update = () => {
                this.$store.commit('handleFreeze', { val: true, time: 2000 })
                gsap.set('.hoop-over', { opacity: 0})
            }
            // outside draggable function / this scope
            const throws = () => this.$store.commit('setThrows')
            const gameStop = () => (this.$store.commit('handleGameStop', true), gsap.killTweensOf('#timer-bar'))
            const scoreIt = () => (this.$store.commit('setRoundScore', 25))
            const handleShot = (status) => (this.shotStatus = status)

            let aimExit

            //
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
                            gsap.to(ball, { delay: 2.5, x: 0, y: 0, scale: 1, opacity: 1, duration: 0.25 })
                            checkHit()
                            update()
                        }
                    })
                    // throw ball
                    tl2.to(ball, { x: aim.x, y: aimY, duration: 0.25, ease: 'circ.out' })
                       .to(ball, { scale: scale, duration: 0.5 }, '-=0.5')
                    gsap.to(timerBar, { width: '100%', duration: 1, delay: 1, ease: "none" })

                    function checkHit() {

                        allTargets.forEach((target) => {
                            
                            if(target.includes('1') && !isHit) {
                                if (Draggable.hitTest(hit, target, '40%')) {
                                    scoreIt()
                                    isHit = true
                                    tl2.pause()
                                    
                                    const tl = gsap.timeline() 

                                    gsap.to('.hoop-over', { opacity: 1, duration: 0.25, delay: 0.25})
                                    
                                    gsap.to('#box1bg', { fill: 'rgba(238, 193, 64, 0.75)', duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                                    gsap.to('#box1', { opacity:0.65, duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })

                                    tl.to(ball, {x: `+=${pos().x}`, y: `+=${pos().y}`, duration: 0.5, delay: 0.25, ease: 'sine'})
                                        .to(ball, { x: 0, y: 0, duration: 2.5, scale: 1, ease: 'bounce.out' })

                                }
                                
                            }
                            else if(target.includes('2') && !isHit) {
                                if (Draggable.hitTest(hit, target, '45%')) {
                                    scoreIt()
                                    isHit = true
                                    tl2.pause()

                                    const tl = gsap.timeline() 

                                    gsap.to('.hoop-over', { opacity: 1, duration: 0.25, delay: 0.25})

                                    gsap.to('#box2bg', { fill: 'rgba(238, 193, 64, 0.75)', duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                                    gsap.to('#box2', { opacity:0.65, duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                                    
                                    tl.to(ball, {
                                        duration: 0.5, 
                                        delay: 0.25,
                                        ease: 'circ.out',
                                        motionPath: {
                                          path: `#score2${target.slice(-1)}`,
                                          align: `#score2${target.slice(-1)}`,
                                          alignOrigin: [0.5, 0.5]
                                        }})
                                        .to(ball, { y: 0, transformOrigin: '50% 50%', duration: 2.5, scale: 1, ease: 'bounce.out' }, '>')
                                        .to(ball, { x: 0, duration: 2.5, ease: 'bounce.out' }, '> + 4')

                                }
                                
                            }
                            else if(target.includes('3') && !isHit) {
                                if (Draggable.hitTest(hit, target, '50%')) {
                                    scoreIt()
                                    isHit = true
                                    tl2.pause()
                                    
                                    const tl = gsap.timeline() 

                                    gsap.to('.hoop-over', { opacity: 1, duration: 0.25, delay: 0.25})
                                    
                                    gsap.to('#box3bg', { fill: 'rgba(238, 193, 64, 0.75)', duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                                    gsap.to('#box3', { opacity:0.65, duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })

                                    tl.to(ball, {
                                        duration: 0.5, 
                                        delay: 0.25,
                                        ease: 'circ.out',
                                        motionPath: {
                                            path: `#score3${target.slice(-1)}`,
                                            align: `#score3${target.slice(-1)}`,
                                          alignOrigin: [0.5, 0.5]
                                        }})
                                        .to(ball, { y: 0, transformOrigin: '50% 50%', duration: 2.5, scale: 1, ease: 'bounce.out' }, '>')
                                        .to(ball, { x: 0, duration: 2.5, ease: 'bounce.out' }, '> + 4')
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