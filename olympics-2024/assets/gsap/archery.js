import gsap from 'gsap'
import Draggable from 'gsap/Draggable'
import InertiaPlugin from 'gsap/InertiaPlugin'
import drawSVG from 'gsap/DrawSVGPlugin'
gsap.registerPlugin(Draggable, InertiaPlugin, drawSVG)
import { mapState } from 'vuex'

export const archeryGame = {
    computed: {
        ...mapState(['throws', 'gameStop']),
        widthRange() {
            return window.innerWidth > 768 ? 250 : window.innerWidth/3
        },
        heightMod() {
            let heightModVar
            switch(true) {
                case window.innerHeight > 1500:
                    heightModVar = 21
                    break
                case window.innerHeight > 1400:
                    heightModVar = 20
                    break
                case window.innerHeight > 1200:
                    heightModVar = 17
                    break
                case window.innerHeight > 1000:
                    heightModVar = 13.5
                    break
                case window.innerHeight > 800:
                    heightModVar = 12
                    break
                default:
                    heightModVar = 10
                    break 
            }
            return heightModVar
        }
     },
    data() {
        return {
          shotStatus: 'Bullseye!',
      }  
    },
    methods: {
        playTarget() {
            
                gsap.to('#archeryTarget', { x: -this.widthRange , duration: 0.25 })
                const tl = gsap.timeline({ delay: 1, repeat: -1, yoyo: true })
                tl.to('#archeryTarget', { x: this.widthRange , duration: 2, ease: 'sine.inOut' })
        },

        setBoard() {
            gsap.set('#archeryTarget', { x: -this.widthRange })
            gsap.set('#arrow, .meters, .aim-module', { opacity: 0 }),
            gsap.set(' #ball', { scale: 0})
            gsap.set('.aim, .meters', { scale: 0.9 })
            gsap.set('.meter:nth-child(3)', { drawSVG: '0% 0%' })
            gsap.set('.meter:nth-child(4)', { drawSVG: '0% 0%' })
            this.$store.commit('setTimeBonus', 0)   
            setTimeout(() => this.playBoard(), 1000)
        },

        playBoard() {
            this.$store.commit('handleFreeze', { val: true, time: 3000 })
            
            const tl = gsap.timeline()
            tl.to('.game-module, .aim-module', { opacity: 1, y: 0, duration: 0.5, ease: 'sine' })
                .add(() => showArrow())
                .add(() => this.playTarget(), '+=1')

            const showArrow = () => {
                const tl = gsap.timeline({ onComplete: () => this.$store.commit('setFirstTime') })
                tl.to('#arrow', { opacity: 1, duration: 1, ease: 'sine' })
                    .to('.meters', { opacity: 1, ease: 'sine' }, '<')
                    .to('.aim #arrow #border', { stroke: this.firstTime ? '#FFD743' : 'rgba(0,0,0,.1)', duration: 0.25, repeat: 5, yoyo: true, ease: 'circ.inOut' }, '< +0.5')
            }
            //
            setTimeout(() => (this.setAim()), 1000)
        },

        setAim() {
            
            const arrow = document.querySelector("#arrow")
            const arrowPoint = document.querySelector("#point")
            const hit = document.querySelector("#arrow #hit")
            const bounds = document.querySelector("#bounds")
            const target = document.querySelector('#archeryTarget').getBoundingClientRect()
            const aspectRatio = window.innerWidth / window.innerHeight
            
            const targetY = aspectRatio <1 ? -(window.innerHeight/this.heightMod-2) : -(window.innerHeight/this.heightMod)
            
            let aim
            
            // outside draggable function / this scope
            
            const update = () => {
                this.throws === 0 ? this.$store.commit('setScore') : null
                this.$store.commit('handleFreeze', { val: true, time: 2000 })
                setTimeout(() => { handleShot('') }, 1500)
            }
            const throws = () => this.$store.commit('setThrows')
            const restartTarget = () => this.playTarget()
            const gameStop =() => (this.$store.commit('handleGameStop', true), gsap.killTweensOf('#timer-bar'))
            const scoreIt = (val) => ((console.log('scoring'), this.$store.commit('setRoundScore', val)))
            const handleShot = (val) => (this.shotStatus = val)
            const handleArcheryAudio = (audioId) => this.$store.dispatch('audio/handleAudio', { audioId: audioId, mode: 'play' })
            let firstDrag = true
            //
            Draggable.create(arrow, {
                type: "x,y",
                edgeResistance: 0.65,
                bounds: bounds,
                onDrag() {
                    firstDrag && (handleArcheryAudio('archery_bow'), firstDrag = false)
                    aim = { x: (this.x *= -1), y: (this.y *= -1)}
                    // rotate 
                    gsap.to('.meters', { rotation: aim.x / 9.333, ease: 'expo' })
                    gsap.to(arrow, { rotation: aim.x*.7 , ease: 'expo' })
                    // draw path 
                    let a = this.y / 2 * -1
                    gsap.to('.meter:nth-child(3)', { drawSVG: `${a * 4}%` })
                    gsap.to('.meter:nth-child(4)', { drawSVG: `${a * 4}%` })
                },

                onRelease() {
                    throws()
                    gameStop()
                    handleArcheryAudio('archery_release')
                    firstDrag = true
                            
                    // reset draw path
                    gsap.to('.meter:nth-child(3)', { drawSVG: '0% 0%', duration: 0.5, ease: 'power4' })
                    gsap.to('.meter:nth-child(4)', { drawSVG: '0% 0%', duration: 0.5, ease: 'power4' })
                    gsap.to('.meters', { rotation: 0, duration: 0.5, ease: 'expo' })
                    const checkHitSpot = () => {
                        gsap.set(arrowPoint, {opacity:1, delay:1.75})
                        gsap.to(arrow, { delay: 1.75, x: 0, y: 0, rotateZ: 0, scale: .25, duration: 0 })
                        gsap.to(arrow, { delay: 2.25, x: 0, y: 0, scale: 1, opacity: 1, duration: 0.25 })
                        gsap.killTweensOf('#archeryTarget')
                        checkHit()
                        update()
                    }
                    // shoot
                    console.log(-(target.y/4.23))
                    gsap.to(arrow, {x: (aim.x), y: targetY , scale: .15, duration: 0.15, ease: 'circ.out', onComplete: () => checkHitSpot()})
                    gsap.set(arrowPoint, {opacity:0})


                    function checkHit() {
                        // Check for Target hits
                        if (Draggable.hitTest(hit, '.ring#gold', '100%')) {
                            handleShot('Bullseye - 25 Points!')
                            handleArcheryAudio('archery_hit')
                            scoreIt(25)
                        }
                        else if (Draggable.hitTest(hit, '.ring#red', '100%')) {
                            handleShot('Red Ring - 15 Points')
                            handleArcheryAudio('archery_hit')
                            scoreIt(15)
                        }
                        else if (Draggable.hitTest(hit, '.ring#blue', '100%')) {
                            handleShot('Blue Ring - 10 Points')
                            handleArcheryAudio('archery_hit')
                            scoreIt(10)
                        }
                        else if (Draggable.hitTest(hit, '.ring#black', '80%')) {
                            handleShot('Black Ring - 5 Points')
                            handleArcheryAudio('archery_hit')
                            scoreIt(5)
                        } else {
                            handleShot('Missed')
                            handleArcheryAudio('archery_miss')
                        }
                        
                        setTimeout(() => {
                            restartTarget()
                                gsap.to(target, { delay: 2.25, x: -250, duration: 0.25 })
                                gsap.to(arrow, {opacity: 0, duration: 0.25, ease: 'sine.out' })
                            }, 1500)
                        }
                },
            })
        }
    }
}