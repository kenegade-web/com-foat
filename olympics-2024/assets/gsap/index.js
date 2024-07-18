import gsap from 'gsap'
import Draggable from 'gsap/Draggable'
import InertiaPlugin from 'gsap/InertiaPlugin'
import drawSVG from 'gsap/DrawSVGPlugin'
import Flip from 'gsap/Flip'
gsap.registerPlugin(Draggable, InertiaPlugin, drawSVG, Flip)
import { mapState } from 'vuex'

export const animations = {
    computed: { ...mapState(['targets', 'throws', 'firstTime', 'rows']) },
    data() {
        return {
            goal: Object
        }
    },
    mounted() {
        this.setIntro()
        window.gsap = gsap
        // this.setBoard()
    },

    methods: {

        setIntro() {
            // gsap.set('.ren-logo, .ren-logo path:nth-of-type(3), .modal, .start, .top, .leaderboard', { opacity: 0 })
            gsap.set('.fb-logo', { y: '100%', opacity: 0 })
            this.playIntro()
        },

        playIntro() {
            const tl = gsap.timeline()
            tl.to('.ren-logo', { opacity: 1, duration: 1, ease: 'sine' }, '0.5')
                .to('.fb-logo', { y: 0, opacity: 1, duration: 3, ease: 'elastic.inOut' }, '< + 2')
                .to('button.start, button.leaderboard', { opacity: 1 }, '> -0.5')
        },
        playVideo() {
            gsap.set('.video', { opacity: 0 })
            gsap.to('.video', { opacity: 1, duration: 1.5, ease: 'sine' })
            setTimeout(() => {
                this.$store.commit('handlePlayVideo')
            }, 1500)
            
        },
        playLogo() {
            // calc left
            let left = window.innerWidth >= 1100
                        ? ((window.innerWidth - 1100) / 2) * -1
                        : document.querySelector('.ren-logo').getBBox().x / 2 * -1
            // mobile fix
            window.innerWidth > 800 && gsap.set('.fb-logo', {left: '30%'})

            const tl = gsap.timeline()
            tl.to('.ren-logo', { left: left, duration: 1, ease: 'sine' })
                .to('.ren-logo path:nth-of-type(1)', { opacity: 0, duration: 0.5, ease: 'sine' }, '<')
                .to('.ren-logo path:nth-of-type(3)', { opacity: 1, duration: 0.5, ease: 'sine' }, '<')
                .to('.fb-logo', { y: '50%', duration: 0.5, ease: 'sine.inOut' }, '< + 0.5')
                .to('.option, button.start, button.leaderboard, .fb-logo', { opacity: 0, ease: 'sine' }, '<')
                .to('.ren-logo', { opacity: 0, ease: 'sine' }, '< +1')
                .add(() => this.$store.commit('playVideo'))
        },

        playView() {
            let exists = document.querySelector('.modal')
            exists && gsap.to('.modal', { opacity: 1, y: 0, duration: 0.5, ease: 'sine' })
        },

        playResponse() {
            gsap.set('.modal, .modal header, .modal section, .modal footer ', { opacity: 0, y: '10%'})
            gsap.set('.modal header, .modal section, .modal footer ', { opacity: 0})

            const tl = gsap.timeline()
            tl.to('.modal header, .modal section, .modal footer', { opacity: 1, duration: 0.5 })
              .to('.modal', { opacity: 1, y: 0, duration: 0.5, ease: 'sine' }, '<')
        },

        fixLeaderboard() {
            const tl = gsap.timeline()
            tl.to('.modal', { opacity: 1, y: '10%', duration: 0.5 })
        },


        playTitle() {
            const title = 'section h1'
            gsap.set(title,{opacity:0})
            gsap.to('.top', { opacity: 1 })
            gsap.to(title, { opacity: 1, duration: 0.5, delay: 0.5, ease: 'sine' })
        },

        playForm() {
            const tl = gsap.timeline()
            tl.to('.ren-logo', { opacity: 1, duration: 1, ease: 'sine' }, '0.5')
                .to('.fb-logo', { y: 0, scaleX: 1, opacity: 1, duration: 1, ease: 'elastic.inOut' }, '< + 2')
        },

        playBgIn() {
            gsap.set('.bg-game', {opacity: 1})
            gsap.set('.aim-module', {opacity: 0})

            const tl = gsap.timeline()
            tl.to('.bg-main', {opacity: 0, delay: 0.25, duration: 0.25, ease: 'sine'})
              .to('.aim-module', {opacity: 1, duration: 0.25, ease: 'sine'}, '<')
        },

        playBgOut() {
            const tl = gsap.timeline()
            tl.to('.game-module, .aim-module', {opacity: 0, duration: 0.25, ease: 'sine'})
              .to('.bg-main', {opacity: 1, duration: 0.25, ease: 'sine'}, '<')
              .to('.bg-game', {opacity: 1})
        },

        playSummary() {
            const tl = gsap.timeline()
            tl.to('.arena-area, .target-area, .aim-module', {opacity: 0, duration: 0.25, ease: 'sine', pointerEvents: 'none'})
              .to('.summary', { opacity: 1, y: '40%', duration: 0.5, ease: 'sine' })  
        },

        playHalftime() {
            const tl = gsap.timeline()
            tl.to('.game-module, .aim-module', {opacity: 0, duration: 0.25, ease: 'sine'})
              .to('.bg-main', {opacity: 1, duration: 0.25, ease: 'sine'}, '<')
              .to('.bg-game', {opacity: 1})
        },

        playOutro() {
            const tl = gsap.timeline()
            tl.to('.game-module, .aim-module', {opacity: 0, duration: 0.25, ease: 'sine'})
              .to('.bg-main', {opacity: 1, duration: 0.25, ease: 'sine'}, '<')
        },

        playBlocker() {
            const goalBounds = document.querySelector('.goal-wrap').getBoundingClientRect()
            const keeperBox = document.querySelector('#keeper').getBoundingClientRect()
                const tl = gsap.timeline({ delay: 1, repeat: -1, yoyo: true })
                tl.to('#keeper', { x: (goalBounds.width/2-keeperBox.width/2), duration: .5, ease: 'sine.inOut' })
                .to('#keeper', { x: -(goalBounds.width/2-keeperBox.width/2), duration: .75, ease: 'sine.inOut' })
                .to('#keeper', { x: (goalBounds.width/2-keeperBox.width/2), duration: 1, ease: 'sine.inOut' })
                
            //   .to('#keeper', { x: (goal.left + goal.width), duration: 1.5, ease: 'sine.inOut' })
            //   .to('#keeper', { x: goal.left, duration: 1.5, ease: 'sine.inOut' })
            },

        playTargets() {
            const area = document.querySelector('.goal-wrap').getBoundingClientRect()
            console.log('area = ' + area)
            
            let item = document.querySelector(`#T${this.rows[0][0]}`).getBoundingClientRect()
            let item2 = document.querySelector(`#T${this.rows[0][1]}`).getBoundingClientRect()
            let item3 = document.querySelector(`#T${this.rows[0][2]}`).getBoundingClientRect()

            const tl = gsap.timeline({repeat: -1})

            // if(this.rows[0][0] === 1) {
            //     tl.to(`#T${this.rows[0][0]}`, { x: (area.right - item.right) + 50, duration: 0.5, ease: 'linear' })
            //       .to(`#T${this.rows[0][0]}`, { x: 0, duration: 0.5, ease: 'linear' })
            //     } else {
            //     // tl.to(`#T${this.rows[0][0]}`, { x: (area.left - item.left) - 50, duration: 0.5, ease: 'linear' })
            //     //     .to(`#T${this.rows[0][0]}`, { x: 0, duration: 0.5, ease: 'linear' })
            //     }

            // const tl2 = gsap.timeline({repeat: -1})

            //     tl2.to(`#T${this.rows[0][1]}`, { x: (item2.left - area.left), duration: 0.5, ease: 'linear' })
            //       .to(`#T${this.rows[0][1]}`, { x: (item2.right - area.right), duration: 1, ease: 'linear' })
            //       .to(`#T${this.rows[0][1]}`, { x: 0, duration: 0.5, ease: 'linear' })

            // const tl3 = gsap.timeline({repeat: -1})

            // // if(this.rows[0][2] === 7) {
            // //     tl3.to(`#T${this.rows[0][2]}`, { x: (area.right - item3.right) + 50, duration: 1.5, ease: 'linear' })
            // //       .to(`#T${this.rows[0][2]}`, { x: 0, duration: 1.5, ease: 'linear' })
            // //     } else {
            // //     tl3.to(`#T${this.rows[0][2]}`, { x: (area.left - item3.left) - 50, duration: 1.5, ease: 'linear' })
            // //         .to(`#T${this.rows[0][2]}`, { x: 0, duration: 1.5, ease: 'linear' })
            // //     }
            },

        setBoard() {
            const all = document.querySelectorAll('[id^=T]')
            const goal = document.querySelector('.goal-wrap')
            gsap.set('#keeper', { y: "+=10" })
            gsap.set(all, { y: '-100vh', opacity: 0 })
            gsap.set('#ball, .meters, .aim-module', { opacity: 0 }),
            gsap.set('.aim, .meters', { scale: 0.9 })
            gsap.set('.meter:nth-child(3)', { drawSVG: '0% 0%' })
            gsap.set('.meter:nth-child(4)', { drawSVG: '0% 0%' })

            const goalSpan = document.createElement('span')
            goalSpan.style.display = 'block'
            goalSpan.style.width = '80%'
            goalSpan.style.height = '80%'
            goalSpan.style.margin = '-20% auto'
            goalSpan.style.position = 'absolute'
            goalSpan.style.top = '0'
            goalSpan.style.bottom = '0'
            goalSpan.style.left = '0'
            goalSpan.style.right = '0'
            goalSpan.id = 'goalTarget'
            if (goal) {
                goal.appendChild(goalSpan)
            }
            // all.forEach((el, i) => {
            //         // hide point icons
            //         gsap.set(`#${el.id} .icon .high, #${el.id} .icon .low`, { opacity: 0 })
            //         // show current point icons
            //         this.targets[i + 1][1] === 1
            //             ? gsap.set(`#${el.id} .high`, { opacity: 1 })
            //             : gsap.set(`#${el.id} .low`, { opacity: 1 })
            //     })

                // hide unused targets
                let remove = Object.keys(this.targets).filter(n => !this.rows[0].includes(+n))
                remove.forEach(el => {
                    gsap.set(`#T${el}`, {display: 'none'})
                })
                
                setTimeout(() => this.playBoard(), 1000)
        },

        playBoard() {
            this.$store.commit('handleFreeze', { val: true, time: 3000 })
            
            const all = [...document.querySelectorAll('[id^=T]')].reverse()

            const tl = gsap.timeline()
            tl.to('.game-module, .aim-module', { opacity: 1, y: 0, duration: 0.5, ease: 'sine' })
                .to(all, { opacity: 1, duration: 0 })
                .to(all, { y: 0, duration: 0.65, stagger: 0.15, ease: 'back' })
                .add(() => showBall())
                // .add(() => this.playTargets())
                .add(() => this.playBlocker(), '+=1')

            const showBall = () => {
                const tl = gsap.timeline({ onComplete: () => this.$store.commit('setFirstTime') })
                tl.to('#ball', { opacity: 1, duration: 1, ease: 'sine' })
                    .to('.meters', { opacity: 1, ease: 'sine' }, '<')
                    .to('.aim #ball #border', { stroke: this.firstTime ? '#FFD743' : 'rgba(0,0,0,.1)', duration: 0.25, repeat: 5, yoyo: true, ease: 'circ.inOut' }, '< +0.5')
            }
            //
            setTimeout(() => this.setAim(), 1000)
        },

        setAim() {
            const ball = document.querySelector("#ball")
            const hit = document.querySelector("#ball #hit")
            const bounds = document.querySelector("#bounds")
            const keeper = document.querySelector("#keeper")
            const goalBox = document.querySelector('.goal-wrap').getBoundingClientRect()
            const targets = document.querySelectorAll('[id^=T]')
            const rows = this.rows

            let aim
            let currentThrow = []
            let currentBonus = []
            let currentBoard = []

            // outside draggable function / this scope

            const update = () => {
                this.$store.commit('setCurrent', currentThrow)
                this.$store.commit('setBonus', currentBonus)
                currentBonus = ''
                gsap.to('.meters', { rotation: 0 })
                //
                this.$store.commit('handleFreeze', { val: true, time: 2000 })
            }
            const throws = () => this.$store.commit('setThrows')
            const restartBlocker = () => this.playBlocker()

            //
            console.log(ball)
            Draggable.create(ball, {
                type: "x,y",
                edgeResistance: 0.65,
                bounds: bounds,
                onDrag() {
                    aim = { x: (this.x *= -1) * 6, y: (this.y *= -1) * 5.5 }
                    // console.table(aim)
                    // rotate 
                    gsap.to('.meters', { rotation: aim.x / 9.333, ease: 'expo' })
                    gsap.to('#ball', { rotateZ: aim.x / 9.333, rotation: this.x *= -1, ease: 'expo' })
                    // draw path 
                    let a = (this.y / 2 * -1) < 100 ? (this.y / 2 * -1) : 100
                    gsap.to('.meter:nth-child(3)', { drawSVG: `${a}%` })
                    gsap.to('.meter:nth-child(4)', { drawSVG: `${a}%` })
                },

                onRelease() {
                    throws()
                    // reset draw path
                    gsap.to('.meter:nth-child(3)', { drawSVG: '0% 0%', duration: 0.5, ease: 'power4' })
                    gsap.to('.meter:nth-child(4)', { drawSVG: '0% 0%', duration: 0.5, ease: 'power4' })
                    const tl2 = gsap.timeline({
                            onUpdate: () => {
                                gsap.to(ball, { delay: 1.75, x: 0, y: 0, rotateZ: 0, scale: 1, duration: 0 })
                                gsap.to(ball, { delay: 2.25, x: 0, y: 0, scale: 1, opacity: 1, duration: 0.25 })
                                checkHit()
                                update()
                            }
                        })
                    // throw ball
                    tl2.to(ball, {x: aim.x, y: -(goalBox.y+goalBox.height+50), scale:.5, duration: 0.75, ease: 'circ.out'})
                       .to(ball, { scale: 0.65, duration: 1 }, '-=1')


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
                                    restartBlocker()
                                    gsap.to(ball, {opacity: 0, duration: 0.25, ease: 'sine.out' })
                                }, 1500)
                            }
                            else if (Draggable.hitTest(hit, '#goalTarget', '10%')) {
                                
                                console.log('GOOOOAAAALLLLL!!!!')
                                // its a hit
                                // pause
                                tl2.pause()
                                gsap.killTweensOf('#keeper'),
                                gsap.to('#keeper .outline', {fill: '#E13758', duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' }),
                                // play
                                setTimeout(() => {
                                    restartBlocker()
                                    gsap.to(ball, {opacity: 0, duration: 0.25, ease: 'sine.out' })
                                }, 1500)
                            }
                        // current.forEach((target) => {
                        //     if (Draggable.hitTest(hit, target, '5%')) {
                        //         // used in the above update function
                        //         currentThrow = [...new Set([...currentThrow, target.id])]
                        //         currentBonus = [...new Set([...currentBonus, target.id])]
                        //         currentBoard = [...active].filter((el) => !currentThrow.includes(el.id))
                        //         // its a hit
                        //         // pause
                        //         tl2.pause()
                        //         gsap.killTweensOf(target),
                        //         gsap.to(`#${target.id} rect`, {fill: '#88E143', duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' }),
                        //         gsap.to(`#${target.id} polygon`, {fill: '#64BF13', duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' })
                        //         // play
                        //         setTimeout(() => {
                        //             gsap.to(`#${target.id}`, {opacity: 0, duration: 0.25, ease: 'sine.out' })
                        //             gsap.to(ball, {opacity: 0, duration: 0.25, ease: 'sine.out' })
                        //         }, 1500)
                        //     }
                        //     else if (Draggable.hitTest(hit, '#keeper', '5%')) {
                        //         // its a hit
                        //         // pause
                        //         tl2.pause()
                        //         gsap.killTweensOf('#keeper'),
                        //         gsap.to('#keeper .outline', {fill: '#E13758', duration: 0.25, repeat: 5, yoyo: true, ease: 'sine.inOut' }),
                        //         // play
                        //         setTimeout(() => {
                        //             restartBlocker()
                        //             gsap.to(ball, {opacity: 0, duration: 0.25, ease: 'sine.out' })
                        //         }, 1500)
                        //     }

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