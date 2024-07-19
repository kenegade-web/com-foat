import gsap from 'gsap'
import Draggable from 'gsap/Draggable'
import InertiaPlugin from 'gsap/InertiaPlugin'
import drawSVG from 'gsap/DrawSVGPlugin'
import Flip from 'gsap/Flip'
gsap.registerPlugin(Draggable, InertiaPlugin, drawSVG, Flip)
import { mapState } from 'vuex'

export const soccerGame = {
    computed: { ...mapState(['throws', 'gameStop']) },
    methods: {
        playKeeper() {
            const goalBounds = document.querySelector('.goal-wrap').getBoundingClientRect()
            const keeperBox = document.querySelector('#keeper').getBoundingClientRect()
                const tl = gsap.timeline({ delay: 1, repeat: -1, yoyo: true })
                // const tl = gsap.timeline({ delay: 1 })
                tl.to('#keeper', { x: (goalBounds.width/2-keeperBox.width/2), duration: .5, ease: 'sine.inOut' })
                .to('#keeper', { x: -(goalBounds.width/2-keeperBox.width/2), duration: .75, ease: 'sine.inOut' })
                .to('#keeper', { x: (goalBounds.width/2-keeperBox.width/2), duration: 1, ease: 'sine.inOut' })


            },

        setBoard() {
            const all = document.querySelectorAll('[id^=T]')
            const goal = document.querySelector('.goal-wrap')
            gsap.set('#keeper', { y: "+=10" })
            gsap.set(all, { y: '-100vh', opacity: 0 })
            gsap.set('#ball, .meters, .aim-module', { opacity: 0 }),
            // gsap.set('.aim, .meters', { scale: 0.9 })
            gsap.set('.meter:nth-child(3)', { drawSVG: '0% 0%' })
            gsap.set('.meter:nth-child(4)', { drawSVG: '0% 0%' })

            const goalSpan = document.createElement('span')
            goalSpan.style.display = 'block'
            goalSpan.style.width = '90%'
            goalSpan.style.height = '40%'
            goalSpan.style.margin = '0% auto'
            goalSpan.style.position = 'absolute'
            goalSpan.style.inset = 0
            goalSpan.id = 'goalTarget'
            if (goal) {
                goal.appendChild(goalSpan)
            }
                
                setTimeout(() => this.playBoard(), 1000)
        },

        playBoard() {
            this.$store.commit('handleFreeze', { val: true, time: 3000 })
            
            const tl = gsap.timeline()
            tl.to('.game-module, .aim-module', { opacity: 1, y: 0, duration: 0.5, ease: 'sine' })
                .add(() => showBall())
                .add(() => this.playKeeper(), '+=1')

            const showBall = () => {
                const tl = gsap.timeline({ onComplete: () => this.$store.commit('setFirstTime') })
                tl.to('#ball', { opacity: 1, duration: 1, ease: 'sine' })
                    .to('.meters', { opacity: 1, ease: 'sine' }, '<')
                    .to('.aim #ball #border', { stroke: this.firstTime ? '#FFD743' : 'rgba(0,0,0,.1)', duration: 0.25, repeat: 5, yoyo: true, ease: 'circ.inOut' }, '< +0.5')
            }
            //
            setTimeout(() => (this.setAim()), 1000)
            setTimeout(() => this.startTimer(), 2000)

  
        },
        startTimer() {
            console.log('start timer')
            this.$store.commit('resetTimeBonus')
            this.$store.commit('handleGameStop', false)
            const timerBar = document.querySelector("#timer-bar")
            gsap.fromTo(timerBar, {width:'100%'}, { width: 0, duration: 10, ease: "none" })
            this.$store.dispatch('goTimer')
        },

        setAim() {
            
            const ball = document.querySelector("#ball")
            const hit = document.querySelector("#ball #hit")
            const bounds = document.querySelector("#bounds")
            const goalBox = document.querySelector('.goal-wrap>img').getBoundingClientRect()
            const targets = document.querySelectorAll('[id^=T]')
            const rows = this.rows
            const timerBar = document.querySelector("#timer-bar")
            
            
            let aim
            let currentThrow = []
            let currentBonus = []
            let currentBoard = []
            
            // outside draggable function / this scope
            
            const update = () => {
                this.$store.commit('setCurrent', currentThrow)
                this.$store.commit('setBonus', currentBonus)
                currentBonus = ''
                //
                this.$store.commit('handleFreeze', { val: true, time: 2000 })
            }
            const throws = () => this.$store.commit('setThrows')
            const restartKeeper = () => (this.playKeeper(), setTimeout(()=>this.startTimer(), 1000))
            const gameStop =() => (this.$store.commit('handleGameStop', true), gsap.killTweensOf('#timer-bar'))
            const scoreIt =() => (this.$store.commit('setScore', 25))
            //
            Draggable.create(ball, {
                type: "x,y",
                edgeResistance: 0.65,
                bounds: bounds,
                onDrag() {
                    aim = { x: (this.x *= -1), y: (this.y *= -1)}
                        // rotate 
                    gsap.to('.meters', { rotation: aim.x / 9.333, ease: 'expo' })
                        // draw path 
                    let a = this.y / 2 * -1
                    gsap.to('.meter:nth-child(3)', { drawSVG: `${a * -1}%` })
                    gsap.to('.meter:nth-child(4)', { drawSVG: `${a}%` })
                },

                onRelease() {
                    throws()
                    gameStop()
                            
                    // reset draw path
                    gsap.to('.meter:nth-child(3)', { drawSVG: '0% 0%', duration: 0.5, ease: 'power4' })
                    gsap.to('.meter:nth-child(4)', { drawSVG: '0% 0%', duration: 0.5, ease: 'power4' })
                    const tl2 = gsap.timeline({
                            onUpdate: () => {
                            gsap.to(ball, { delay: 1.75, x: 0, y: 0, rotateZ: 0, scale: .25, duration: 0 })
                            gsap.to(ball, { delay: 2.25, x: 0, y: 0, scale: .5, opacity: 1, duration: 0.25 })
                                checkHit()
                                update()
                        }
                        })
                    // throw ball
                   tl2.to(ball, {x: (aim.x+(aim.x/4)), y:-(goalBox.y-goalBox.height), scale: .15, duration: 0.5, ease: 'circ.out'})
                        .to(ball, { scale: 0.465, duration: 1 }, '-=1')
                    gsap.to(timerBar, {width:'100%', duration: 1, delay:1, ease: "none" })

                    function checkHit() {
                        // filter targets - set in rows
                        let active = [...targets].filter(el => rows[0].map(r => `T${r}`).includes(el.id))
                        let current = currentBoard.length === 0 ? active : currentBoard
                        if (Draggable.hitTest(hit, '#keeper', '5%')) {
                            // Keeper Got it
                            console.log('Keeper Got it')
                            // pause
                            tl2.pause()
                            gsap.killTweensOf('#keeper'),
                            gsap.to('#keeper .outline', {fill: '#E13758', duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' }),
                            // play
                            
                                setTimeout(() => {
                                    restartKeeper()
                                    gsap.to(ball, { opacity: 0, duration: 0.25, ease: 'sine.out' })
                                }, 1500)
                            }
                            else if (Draggable.hitTest(hit, '#goalTarget', '10%')) {
                                
                            console.log('GOOOOAAAALLLLL!!!!')
                                scoreIt()
                                // its a hit
                                // pause
                                tl2.pause()
                                gsap.killTweensOf('#keeper'),
                                gsap.to('#keeper .outline', {fill: '#E13758', duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' }),
                                // play
                                setTimeout(() => {
                                    restartKeeper()
                                    gsap.to(ball, {opacity: 0, duration: 0.25, ease: 'sine.out' })
                                }, 1500)
                            }

                            else {
                                // miss
                            setTimeout(() => {
                                    gsap.to(ball, {opacity: 0, duration: 0.25, ease: 'sine.out' })
                                }, 1500)
                            }
                        // })

                    }
                },
            })

        }

    },
}