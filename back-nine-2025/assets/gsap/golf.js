import gsap from 'gsap'
import Draggable from 'gsap/Draggable'
import InertiaPlugin from 'gsap/InertiaPlugin'
import MotionPathPlugin from 'gsap/MotionPathPlugin'
import drawSVG from 'gsap/DrawSVGPlugin'
import Flip from 'gsap/Flip'
import MorphSVGPlugin from 'gsap/MorphSVGPlugin'
gsap.registerPlugin(Draggable, InertiaPlugin, drawSVG, Flip, MotionPathPlugin, MorphSVGPlugin)
import { mapState } from 'vuex'

export const golfGame = {
    computed: { ...mapState(['throws', 'gameStop', 'timeBonus', 'missedBasket', 'hoopPosition', 'golfWind', 'golfSwings', 'golfBlock']) },
    data() {
        return {
            firstTime: true,
            shotStatus: ''
        }
    },
    methods: {
        setGolf() {
            let arrow = document.querySelector("#golf-arrow")
            let path = document.querySelector(".newbounds")
            let ball = document.querySelector("#golf-ball")
            let meter = document.querySelector(".strength")
            let lower = document.querySelector("#lower")
            let target = document.querySelector(".target")
            let targetPath = document.querySelector(".target-path")
            let arrowPath = document.querySelector(".arrow-path")
            let bounds = path.getBBox()
            let windMeter = document.querySelector("#wind-meter")
            let clamp = gsap.utils.clamp(0, 1)
            let initY
            let initLower
            let winHeight = window.innerHeight
            let currentPower
            let currentDirection
            let currentWind
            let adjustedDirection
            let adjustedPower

            // SET / RESET
            gsap.set('.aim-module', { scale: 0.8 })
            gsap.set(arrow, { opacity: 1 })
            gsap.set(meter, { opacity: 1 })
            gsap.set(ball, { clearProps: "all" })
            gsap.set('.strength-color', { drawSVG: 0 })
            gsap.set(target, { scale: 0.8, opacity: 1 })
            gsap.set(arrow,{cursor:"grab"})
            this.$store.commit('setPower', 0)
            this.$store.commit('setDirection', 0)

            const getWind = () => {
                const dir = ['N', 'E', 'S', 'W']
                const randomDir = dir[Math.floor(Math.random() * dir.length)]
                const randomVal = Math.floor(Math.random() * 15) + 1
                return [randomDir, randomVal]
            }
              
              // Example usage
              const [direction, strength] = getWind()
              
              this.$store.commit('setWind', getWind())
              currentWind = this.golfWind
              const windDir = currentWind[0] === 'N' ? 270 : currentWind[0] === 'E' ? 360 : currentWind[0] === 'S' ? 90 : currentWind[0] === 'W' ? 180 : 0
              gsap.to(windMeter, { transformOrigin: "50% 50%", rotate: windDir})
              console.log(`Wind is blowing to the ${this.golfWind[0]} with strength ${this.golfWind[1]}`)
            // dev
            // gsap.set('#ball-paths path', {stroke: 'yellow',  strokeDasharray: '2 4'})

            // FLAG WAVE
            const flagPathWest = document.querySelector('.flag-wave-west')
            const flagPathEast = document.querySelector('.flag-wave-east')
            const flagPathNorth = document.querySelector('.flag-wave-north')
            const flagPathSouth = document.querySelector('.flag-wave-south')
            const flags = [flagPathWest, flagPathEast, flagPathNorth, flagPathSouth]
            const tlWaveEast = gsap.timeline({
                repeat: -1,
                ease: "rough.inOut",
                paused: true
            })
            const tlWaveWest = gsap.timeline({
                repeat: -1,
                ease: "rough.inOut",
                paused: true
            })
            const tlWaveNorth = gsap.timeline({
                repeat: -1,
                ease: "rough.inOut",
                paused: true
            })
            const tlWaveSouth = gsap.timeline({
                repeat: -1,
                ease: "rough.inOut",
                paused: true
            })

            if(currentWind[0] === 'W') {
                gsap.set(flags, {opacity: 0})
                gsap.set(flagPathWest, {opacity: 1})
                tlWaveNorth.pause()
                tlWaveSouth.pause()
                tlWaveEast.pause()
                tlWaveWest.play()
            } else if(currentWind[0] === 'E') {
                gsap.set(flags, {opacity: 0})
                gsap.set(flagPathEast, {opacity: 1})
                tlWaveNorth.pause()
                tlWaveSouth.pause()
                tlWaveWest.pause()
                tlWaveEast.play()
            } else if(currentWind[0] === 'N') {
                gsap.set(flags, {opacity: 0})
                gsap.set(flagPathNorth, {opacity: 1})
                tlWaveSouth.pause()
                tlWaveEast.pause()
                tlWaveWest.pause()
                tlWaveNorth.play()
            } else if(currentWind[0] === 'S') {
                gsap.set(flags, {opacity: 0})
                gsap.set(flagPathSouth, {opacity: 1})
                tlWaveNorth.pause()
                tlWaveEast.pause()
                tlWaveWest.pause()
                tlWaveSouth.play()
            }

            tlWaveEast
            .to(flagPathEast, {
                duration:0.15,
                morphSVG: 'M818.97,366.32c-1.65-1.01-2.89-2-4.77-2.71-1.78-.68-3.58-.94-5.48-.98v11.59c2.79-.8,5.32-2.01,8.32-1.59.85.12,1.66.46,2.5.53,4.16.31,8.25-1.97,10.74-5.17v-.09c-3.9.31-7.86.55-11.31-1.57Z'
            })
            .to(flagPathEast, {
                duration:0.15,
                morphSVG: 'M819.5,370.4c-1.65-1.01-4.59-5.96-6.48-6.68-1.78-.68-2.4-1.06-4.31-1.09v11.59c2.79-.8,4.45.9,7.46,1.32.85.12,2.3.2,3.15.26,4.16.31,8.46-1.62,10.96-4.82v-.09c-3.9.31-7.33,1.62-10.78-.49Z'
            })
            .to(flagPathEast, {
                duration:0.15,
                morphSVG: 'M820.97,366.32c-1.65-1.01-4.89-1-6.77-1.71-1.78-.68-3.58-1.94-5.48-1.98v11.59c2.79-.8,4.32-3.01,7.32-2.59.85.12,5.66.46,6.5.53,4.16.31,5.25,2.03,7.74-1.17v-.09c-3.9.31-5.86-2.45-9.31-4.57Z'
            })

            tlWaveWest
            .to(flagPathWest, {
                duration:0.15,
                morphSVG: 'M785.08,367.89v.09c2.5,3.2,6.58,5.48,10.74,5.17.85-.06,1.66-.41,2.5-.53,3-.42,5.53.79,8.32,1.59v-11.59c-1.9.03-3.7.3-5.48.98-1.88.71-3.12,1.7-4.77,2.71-3.45,2.11-7.41,1.88-11.31,1.57Z'
            })
            .to(flagPathWest, {
                duration:0.15,
                morphSVG: 'M785.08,370.89v.09c2.5,3.2,6.8,5.13,10.96,4.82.85-.06,2.3-.14,3.15-.26,3-.42,4.67-2.12,7.46-1.32v-11.59c-1.9.03-2.53.42-4.31,1.09-1.88.71-4.82,5.66-6.48,6.67-3.45,2.11-6.89.8-10.78.49Z'
            })
            .to(flagPathWest, {
                duration:0.15,
                morphSVG: 'M785.08,370.89v.09c2.5,3.2,3.58,1.48,7.74,1.17.85-.06,5.66-.41,6.5-.53,3-.42,4.53,1.79,7.32,2.59v-11.59c-1.9.03-3.7,1.3-5.48,1.98-1.88.71-5.12.7-6.77,1.71-3.45,2.11-5.41,4.88-9.31,4.57ZZ'
            })

            tlWaveNorth
            .to(flagPathNorth, {
                duration:0.15,
                morphSVG: 'M815.88,363.51c-1.65-1.01-.34-.65-2.22-1.37-1.78-.68-3.04.52-4.95.49v11.59c2.79-.8,3.78-5.48,6.78-5.06.85.12,1.1.12,1.95.18,4.16.31-.04-1.59,2.45-4.79v-.09c-3.9.31-.57,1.17-4.02-.95Z'
            })
            .to(flagPathNorth, {
                duration:0.15,
                morphSVG: 'M814.03,362.5c-1.65-1.01-.34-.65-2.22-1.37-1.78-.68-1.19,1.53-3.09,1.5v11.59c2.79-.8,1.92-6.49,4.93-6.07.85.12,1.1.12,1.95.18,4.16.31.8-2.66,3.3-5.86v-.09c-3.9.31-1.41,2.24-4.87.12Z'
            })
            .to(flagPathNorth, {
                duration:0.15,
                morphSVG: 'M813.23,363.98c-1.65-1.01-.34-.65-2.22-1.37-1.78-.68-.39.05-2.29.02v11.59c2.79-.8,1.12-5,4.13-4.59.85.12,1.27-.18,2-.62,3.04-1.86.2-2.65,2.7-5.85v-.09c-3.9.31-.86,3.02-4.32.91Z'
            })

            tlWaveSouth
            .to(flagPathSouth, {
                duration:0.15,
                morphSVG: 'M799.43,373.41c1.65,1.01.34.65,2.22,1.37,1.78.68,3.04-.52,4.95-.49v-11.59c-2.79.8-3.78,5.48-6.78,5.06-.85-.12-1.1-.12-1.95-.18-4.16-.31.04,1.59-2.45,4.79v.09c3.9-.31.57-1.17,4.02.95Z'
            })
            .to(flagPathSouth, {
                duration:0.15,
                morphSVG: 'M801.28,374.42c1.65,1.01.34.65,2.22,1.37,1.78.68,1.19-1.53,3.09-1.5v-11.59c-2.79.8-1.92,6.49-4.93,6.07-.85-.12-1.1-.12-1.95-.18-4.16-.31-.8,2.66-3.3,5.86v.09c3.9-.31,1.41-2.24,4.87-.12Z'
            })
            .to(flagPathSouth, {
                duration:0.15,
                morphSVG: 'M802.08,372.94c1.65,1.01.34.65,2.22,1.37,1.78.68.39-.05,2.29-.02v-11.59c-2.79.8-1.12,5-4.13,4.59-.85-.12-1.27.18-2,.62-3.04,1.86-.2,2.65-2.7,5.85v.09c3.9-.31.86-3.02,4.32-.91Z'
            })

            // DRAGGABLE TIMELINE 
            const tl = gsap.timeline({ paused: true })
                .fromTo(arrow, {
                        motionPath: {
                            path: path,
                            align: path,
                            autoRotate: true,
                            alignOrigin: [0.5, 0.8],
                            start: 0.5
                        }},
                    {
                        motionPath: {
                            path: path,
                            align: path,
                            autoRotate: true,
                            alignOrigin: [0.5, 0.8],
                            start: 0
                        },
                        immediateRender: true,
                        ease: "sine.inOut"
                    })
                .fromTo(target,
                    {
                        motionPath: {
                            path: targetPath,
                            align: targetPath,
                            autoRotate: false,
                            alignOrigin: [0.5, 0.5],
                            start: 0.5
                        }},
                    {
                        motionPath: {
                            path: targetPath,
                            align: targetPath,
                            autoRotate: false,
                            alignOrigin: [0.5, 0.5],
                            start: 0
                        },
                        immediateRender: true,
                        ease: "sine.inOut"
                    }, "<")
        
            tl.progress(0.5)

            // save initial position
            let initialX = arrow._gsap.x
            let initialY = arrow._gsap.y

            // tweak progress
            const adjustProgress = (rawProgress) => {
                const adjustedProgress = (rawProgress + 1) / 2
                return clamp(adjustedProgress)
            }

            let isDragging = false
            let startX, startY
            let dragWidth = bounds.width
            
            // ON PRESS
            const handleStart = (e) => {
                if (isDragging) return
                isDragging = true
                gsap.set(arrow, {cursor:"grabbing"})
                // set coords
                const clientX = e.clientX || e.touches[0].clientX
                const clientY = e.clientY || e.touches[0].clientY
                startX = clientX
                startY = clientY
                initY = ball.getBoundingClientRect().y + ball.getBoundingClientRect().height / 2
                initLower = lower.getBoundingClientRect().y

                // reset
                tl.progress(0.5)
                gsap.set(target, { scale: 0.8 })
                gsap.set(ball, { clearProps: "all" })
                
                // add handlers
                window.addEventListener("mousemove", handleMove, { passive: false })
                window.addEventListener("touchmove", handleMove, { passive: false })
                window.addEventListener("mouseup", handleEnd)
                window.addEventListener("touchend", handleEnd)

                e.preventDefault()
            }
            
            // ON DRAG
            const handleMove = (e) => {
                if (!isDragging) return
    
                // set coords
                const clientX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : startX)
                const clientY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : startY)
                const deltaX = clientX - startX
                
                // calculate center
                const rawProgress = deltaX / (dragWidth / 2)
                
                // tweaked Progress
                const adjustedProgress = adjustProgress(rawProgress)
                
                // update timeline
                tl.progress(adjustedProgress)
                
                // Convert the progress to a 0-100 direction value where 50 is center
                currentDirection = adjustedProgress * 100
                this.$store.commit('setDirection', currentDirection.toFixed(2))
                
                // additional animations
                const scale = gsap.utils.mapRange(initY, winHeight, 0, 100, clientY)
                currentPower = scale < 0 ? 0 : scale > 100 ? 100 : scale
                this.$store.commit('setPower', currentPower.toFixed(2))
                if (scale >= 0 && scale <= 100) {
                    // strength color
                    gsap.to('.strength-color', { drawSVG: `${scale}%` })
                    const yValue = (scale - 25)
                    // strength arrow 
                    gsap.to('#lower', { y: `+${yValue}`})
                    const widthAdjustment = (scale - 50) / 2
                    gsap.to('#lower', { width: `+${widthAdjustment}` })
                    const targetSize = (yValue / 100)
                    // ball target
                    gsap.set(target, { scale: 0.8 + targetSize })
                }
                e.preventDefault()
            }
            
            // ON END
            const handleEnd = (e) => {
                if (!isDragging) return
                // remove events
                window.removeEventListener("mousemove", handleMove)
                window.removeEventListener("touchmove", handleMove)
                window.removeEventListener("mouseup", handleEnd)
                window.removeEventListener("touchend", handleEnd)
                this.$store.dispatch('audio/handleAudio', { mode: 'play', audioId: 'golf_hit' })
                
                const adjustForWindDirection = (direction) => {
                    const wind = currentWind[1]
                    switch (direction) {
                        case 'E':
                            return -(1.5*wind)
                        case 'W':
                            return 1.5*wind
                        default:
                            return 0
                    }
                }
                const adjustForWindSpeed = (direction) => {
                    const wind = currentWind[1]
                    switch (direction) {
                        case 'N':
                            return 1.5*wind
                        case 'S':
                            return -(1.5*wind)
                        default:
                            return 0
                    }
                }
                const getPath = () => {
                    adjustedDirection = currentDirection + adjustForWindDirection(this.golfWind[0])
                    // console.table(['currentDirection: ' + currentDirection, 'adjustedDirection: ' + adjustedDirection])
                    switch (true) {
                        case (adjustedDirection <= 10):
                            return 'R5'
                        case (adjustedDirection > 10 && adjustedDirection <= 19):
                            return 'R4'
                        case (adjustedDirection > 19 && adjustedDirection <= 28):
                            return 'R3'
                        case (adjustedDirection > 28 && adjustedDirection <= 37):
                            return 'R2'
                        case (adjustedDirection > 37 && adjustedDirection <= 46):
                            return 'R1'
                        case (adjustedDirection > 46 && adjustedDirection <= 55):
                            return 'CC'
                        case (adjustedDirection > 55 && adjustedDirection <= 64):
                            return 'L1'
                        case (adjustedDirection > 64 && adjustedDirection <= 73):
                            return 'L2'
                        case (adjustedDirection > 73 && adjustedDirection <= 82):
                            return 'L3'
                        case (adjustedDirection > 82 && adjustedDirection <= 90):
                            return 'L4'
                        case (adjustedDirection > 90):
                            return 'L5'
                        default:
                            return "CC"
                    }
                }
                const getPower = () => {
                    adjustedPower = currentPower + adjustForWindSpeed(this.golfWind[0])
                    
                    switch (true) {
                        case (adjustedPower <= 10):
                            return '6'
                        case (adjustedPower > 10 && adjustedPower <= 26):
                            return '5'
                        case (adjustedPower > 26 && adjustedPower <= 42):
                            return '4'
                        case (adjustedPower > 42 && adjustedPower <= 58):
                            return '3'
                        case (adjustedPower > 58 && adjustedPower <= 74):
                            return '2'
                        case (adjustedPower > 74 && adjustedPower <= 90):
                            return '1'
                        case (adjustedPower >= 90):
                            return '0'
                        default:
                            return "3"
                    }
                }
                // claude recommended a lookup table . pretty cool
                const filterShot = (input) => {
                    const lookup = {
                    //   'L4-1': 'L4-1', 'L4-2': 'L4-1', 'L4-3': 'L4-1', 'L4-4': 'L4-2', 'L4-5': 'L4-2',
                    //   'L3-1': 'L3-1', 'L3-2': 'L3-1', 'L3-5': 'L3-4',
                    //   'R2-1': 'R2-1', 'R2-2': 'R2-2', 'R2-3': 'R2-3', 'R2-4': 'R2-4', 'R2-5': 'R2-5',
                    //   'R3-1': 'R3-1', 'R3-2': 'R3-2', 'R3-2': 'R3-2', 'R3-5': 'R3-4',
                    //   'R4-0': 'R4-1', 'R4-2': 'R4-1', 'R4-3': 'R4-1', 'R4-4': 'R4-3', 'R4-5': 'R4-3'
                    //   'R5-0': 'R5-1', 'R5-1': 'R5-1', 'R5-2': 'R5-1', 'R5-3': 'R5-1', 'R5-4': 'R5-1', 'R5-1': 'R5-1', 'R5-6': 'R5-1',
                    }
                    return lookup[input] || input
                  }
                const filterVideo = (input) => {
                    const lookupVids = {
                        'L5-0': '1062563029','L5-1': '1062563029', 'L5-2': '1062563029', 'L5-3': '1062563029', 'L5-4': '1062563029', 'L5-5': '1062563029',
                        'L4-0': '1062563029','L4-1': '1062200933', 'L4-2': '1062200924', 'L4-3': '1062070165', 'L4-4': '1062070165', 'L4-5': '1062070165',
                        'L3-0': '1062563114', 'L3-1': '1062200686', 'L3-2': '1062200660', 'L3-3': '1062201132', 'L3-4': '1062201122', 'L3-5': '1062070191',
                        'L2-0': '1062563114', 'L2-1': '1062200755', 'L2-2': '1062200745', 'L2-3': '1062201132', 'L2-4': '1062200723','L2-5': '1062070191',
                        'L1-0': '1062563135', 'L1-1': '1062200839', 'L1-2': '1062200755', 'L1-3': '1062200804', 'L1-4': '1062200794','L1-5': '1062200775','L1-6': '1062070191',
                        'CC-0': '1062563135', 'CC-1': '1062200893', 'CC-2': '1062200878', 'CC-3': '1062200906', 'CC-4': '1062200866', 'CC-5': '1062200852', 'CC-6': '1062563070',
                        'R1-0': '1062563135', 'R1-1': '1062201099', 'R1-2': '1062201099', 'R1-3': '1062201091', 'R1-4': '1062201077','R1-5': '1062201063', 'R1-6': '1062070191',
                        'R2-0': '1062562998', 'R2-1': '1062201044', 'R2-2': '1062201037', 'R2-3': '1062201020', 'R2-4': '1062563100','R2-5': '1062563085', 'R2-6': '1062070191',
                        'R3-0': '1062562998', 'R3-1': '1062201006', 'R3-2': '1062200997', 'R3-3': '1062200983', 'R3-4': '1062200973','R3-5': '1062563038', 'R3-6': '1062563038',
                        'R4-0': '1062562998', 'R4-1': '1062200961', 'R4-2': '1062200946', 'R4-3': '1062563070', 'R4-4': '1062563070','R4-5': '1062563010', 'R4-6': '1062563010',
                        'R5-0': '1062563010', 'R5-1': '1062563010', 'R5-2': '1062563010', 'R5-3': '1062563010', 'R5-4': '1062563010','R5-5': '1062563010', 'R5-6': '1062563010',
                    }
                    const lookupMobileVids = {
                        'L5-0': '1062576193','L5-1': '1062576193', 'L5-2': '1062576202', 'L5-3': '1062576202', 'L5-4': '1062576249', 'L5-5': '1062576249',
                        'L4-0': '1062563029','L4-1': '1062561464', 'L4-2': '1062561446', 'L4-3': '1062576202', 'L4-4': '1062576202', 'L4-5': '1062576202',
                        'L3-0': '1062563114', 'L3-1': '1062561531', 'L3-2': '1062561508', 'L3-3': '1062561492', 'L3-4': '1062561478', 'L3-5': '1062070191',
                        'L2-0': '1062563114', 'L2-1': '1062561604', 'L2-2': '1062561590', 'L2-3': '1062561579', 'L2-4': '1062561566','L2-5': '1062561549',
                        'L1-0': '1062576169', 'L1-1': '1062561680', 'L1-2': '1062561669', 'L1-3': '1062561647', 'L1-4': '1062561637','L1-5': '1062561624','L1-6': '1062576239',
                        'CC-0': '1062576169', 'CC-1': '1062200893', 'CC-2': '1062200878', 'CC-3': '1062200906', 'CC-4': '1062200866', 'CC-5': '1062200852', 'CC-6': '1062576239',
                        'R1-0': '1062576169', 'R1-1': '1062561878', 'R1-2': '1062561866', 'R1-3': '1062561857', 'R1-4': '1062561841','R1-5': '1062561819', 'R1-6': '1062576239',
                        'R2-0': '1062576278', 'R2-1': '1062561811', 'R2-2': '1062561795', 'R2-3': '1062561780', 'R2-4': '1062576267','R2-5': '1062563085', 'R2-6': '1062576232',
                        'R3-0': '1062576278', 'R3-1': '1062561759', 'R3-2': '1062561742', 'R3-3': '1062561719', 'R3-4': '1062561702','R3-5': '1062576232', 'R3-6': '1062576232',
                        'R4-0': '1062576278', 'R4-1': '1062561433', 'R4-2': '1062561406', 'R4-3': '1062563070', 'R4-4': '1062576232','R4-5': '1062576232', 'R4-6': '1062576232',
                        'R5-0': '1062576216', 'R5-1': '1062576216', 'R5-2': '1062576216', 'R5-3': '1062576216', 'R5-4': '1062576216','R5-5': '1062576216', 'R5-6': '1062576216',
                    }
                    if(this.$store.state.mobile) {
                        return lookupMobileVids[input] || input
                    }
                    return lookupVids[input] || input
                }
                
                // CHECK LANDING
                const checkLanding = (shot) => {
                    const lookupLandings = {
                        'L5-0': 'water', 'L5-1': 'water', 'L5-2': 'water', 'L5-3': 'water', 'L5-4': 'water', 'L5-5': 'water', 'L5-6': 'water',
                        'L4-0': 'water', 'L4-3': 'water', 'L4-4': 'water', 'L4-5': 'water',
                        'L3-0': 'water', 'L3-5': 'water',
                        'L2-0': 'water', 'L2-5': 'water',
                        'L1-0': 'water', 'L1-6': 'water',
                        'CC-0': 'water', 'CC-6': 'water',
                        'R1-0': 'water', 'R1-6': 'water',
                        'R2-0': 'water', 'R2-4': 'sand', 'R2-5': 'sand', 'R2-6': 'water',
                        'R3-0': 'water', 'R3-5': 'water', 'R3-6': 'water',
                        'R4-0': 'water', 'R4-3': 'water', 'R4-4': 'water', 'R4-5': 'water', 'R4-6': 'water',
                        'R5-0': 'water', 'R5-1': 'water', 'R5-2': 'water', 'R5-3': 'water', 'R5-4': 'water', 'R5-5': 'water', 'R5-6': 'water'
                    }
                    console.log('landing:'+ lookupLandings['R5-1'])
                    return lookupLandings[shot] || 'safe'
                
                }
                
                // GET SHOT RESULTS
                // GREEN IS 950 Inches x 300 Inches
                let islandWidth = 950
                let islandHeight = 300
                const getResult = (direction, power) => {
                    console.table(['direction: ' + direction, 'power: ' + power])
                    let resultX = direction < 50 ? ((50 - direction)/50)*(islandWidth/2) : ((direction - 50)/50)*(islandWidth/2)
                    let resultY = power < 50 ? ((50 - power) / 50) * (islandHeight / 2) : ((power - 50) / 50) * (islandHeight / 2)
                    let distance = Math.sqrt(Math.pow(resultX, 2) + Math.pow(resultY, 2))
                    
                    return ['resultX: ' + resultX, 'resultY: ' + resultY, 'distance: ' + distance]  
                }

                
                const pathId = getPath()
                const pathElement = document.querySelector(`#${pathId}`)
                const powerId = getPower()
                const getShot = `${pathId}-${powerId}`
                const result = getResult(adjustedDirection, adjustedPower)
                const landing = checkLanding(getShot)
                

                // Convert inches to feet and inches string
                const inchesToFeetAndInches = (inches) => {
                    const feet = Math.floor(inches / 12)
                    const remainingInches = Math.round(inches % 12)
                    return `${feet}' ${remainingInches}"`
                }
                
                // Get distance from result array and convert
                const distance = result[2].split(': ')[1] 
                const formattedDistance = inchesToFeetAndInches(distance)
                console.table([...result, `formatted distance: ${formattedDistance}`])
                this.$store.commit('setResult', [distance, formattedDistance, landing])

                const tlEnd = gsap.timeline()
                tlEnd
                .to(arrow, {
                    duration: 1, 
                    delay: 0.2,
                    ease: 'elastic.out',
                    motionPath: {
                        path: arrowPath,
                        align: arrowPath,
                        alignOrigin: [0.5, 0.5]
                    }
                })
                .set(target, {opacity:0}, '<')

                const tlHit = gsap.timeline()
                if (pathElement) {
                    tlHit
                    .to(ball, {
                        duration: currentPower < 35 ? 1 : currentPower < 65 ? 0.75 : currentPower < 100 ? 0.5 : 0.75, 
                        delay: 0.25,
                        ease: 'circ.out',
                        scale: currentPower < 35 ? 0.7 : currentPower < 65 ? 0.6 : currentPower < 100 ? 0.5 : 0.5,
                        motionPath: {
                            path: `#${pathId}`,
                            align: `#${pathId}`,
                            alignOrigin: [0.5, 0.5],
                            start: 0,
                            end: 1
                        }
                    })
                    .to(ball, { opacity: 0, duration: 0.25}, '< +0.2')
                    .to(arrow, { opacity: 0, duration: 0.25}, '<')
                    .to(meter, { opacity: 0, duration: 0.25}, '<')
                    .add(() => this.$store.commit('setShot', filterShot(getShot)))
                } else {
                    console.error(`#${pathId} not found!`)
                }
                
                // const checkPowerUp = () => {
                //     let powerUp = Math.round(Math.random())
                //     if(!this.$store.state.powerUpUsed && powerUp == 1) {
                //         const randomNum = Math.floor(Math.random() * 3) 
                //         this.$store.commit('setPowerUp', randomNum)
                //         return true
                //     }
                //     return false
                // }

                setTimeout(() => {
                    // if (checkPowerUp()) {
                    //     this.$store.commit('handleAnimate', 'golfVideo')
                    //     this.$store.commit('updateGolf')
                    //     this.$store.commit('setTempVideoId', filterVideo(filterShot(getShot)))
                    //     setTimeout(() => {
                    //         this.$store.commit('setVideo', true)
                    //     }, 2000)
                    // } else {

                        this.$store.commit('handleAnimate', 'golfVideo')
                        this.$store.commit('updateGolf')
                        this.$store.commit('setVideoId', filterVideo(filterShot(getShot)))
                        setTimeout(() => {
                            this.$store.commit('setVideo', true)
                        }, 3000)

                    // }
                }, 1000)
                
                isDragging = false
            }
            
            // add events
            arrow.addEventListener("mousedown", handleStart, { passive: false })
            arrow.addEventListener("touchstart", handleStart, { passive: false })

        }
    }
}