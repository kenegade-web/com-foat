import gsap from 'gsap'
import { mapState, mapGetters } from 'vuex'

const landscape = window.matchMedia('only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)')
const portrait = window.matchMedia('only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)')
const shortLandscape = window.matchMedia('(max-height: 700px) and (orientation: landscape)')
const isLandscape = landscape.matches
const isPortrait = portrait.matches
const isShortLandscape = shortLandscape.matches
export const animations = {
    
    mounted() {
        gsap.set('#wheel-arrow', { x: '100%', opacity: 0 })
        isLandscape && console.log('isLandscape')
        isPortrait && console.log('isPortrait')
        isShortLandscape && console.log('isShortLandscape')

    },
    computed: {
        ...mapGetters({ data: 'questionData' }),
        ...mapState(['question', 'correct', 'incorrect', 'end']),
        questionDegrees() {
            return parseInt(this.data.wheel + 1440)
        }
    },
    methods: {
        spinWheel() {
            const tl = gsap.timeline()
            tl
                .to('#wheel', { rotation: this.questionDegrees, duration: 3, ease: "back.inOut" })
                .to('#wheel', { rotation: this.data.wheel, duration: 0, ease: "back.inOut" })
        },
        introTrans() {
            console.log('degrees:' + this.questionDegrees)
            const tl = gsap.timeline()
            if(isPortrait) {
                tl
                    .to('#left-side', { top: "100%", duration: 1.33, ease: "back.inOut" })
                    .to('#wedge', { bottom: "-120%", duration: 1.33, ease: "back.inOut" }, "<")
                    .to('#wedge', { opacity: 0 })
                    this.wheelTrans()
                    setTimeout(() => {
                        this.$store.commit('handleView')
                    }, 700);
            }
            else {
                tl
                    .to('#left-side', { left: "-100%", duration: 1.33, ease: "back.inOut" })
                    .to('#wedge', { left: "-120%", duration: 1.33, ease: "back.inOut" }, "<")
                    .to('#wedge', { opacity: 0 })
                    this.wheelTrans()
                    setTimeout(() => {
                        this.$store.commit('handleView')
                    }, 700);
            }
        },
        questionTransOut() {
            const tl = gsap.timeline()
            if(isPortrait) {
                tl.to('#left-side', { top: "100%", duration: .8, ease: "back.in" })

                this.end ? (this.transEnd(), setTimeout(() => {
                    this.$store.commit('handleView')
                }, 700)) : (
                    setTimeout(() => {
                        this.wheelTrans()
                    }, 710),
                    setTimeout(() => {
                        this.$store.commit('handleProgress')
                    }, 700)
                )
            }
            else {
                tl
                .to(['#left-side'], { left: "-100%", duration: .8, ease: "back.in" })

            this.end ? (this.transEnd(), setTimeout(() => {
                this.$store.commit('handleView')
            }, 700)) : (
                setTimeout(() => {
                    this.wheelTrans()
                }, 710),
                setTimeout(() => {
                    this.$store.commit('handleProgress')
                }, 700)
            )
            }
            
        },
        wheelTrans() {
            const tl = gsap.timeline()
            if( isLandscape || isShortLandscape) {
                tl
                .to(['#wheel-wrap', '#wheel-center'], { left: "-45%", duration: 1.5, ease: "back.inOut" })
                .to('#wheel-arrow', { x: 55, y: 45, opacity: 1, duration: .75, ease: "power.Out" }, "<")
                .to('#wheel', { rotation: this.questionDegrees, duration: 3.5, ease: "back.inOut" })
                .to('#wheel', { rotation: this.data.wheel, duration: 0, ease: "back.inOut" })
                .to(['#wheel-wrap', '#wheel-center'], { left: "5%", delay: .25, duration: 1.5, ease: "back.inOut" })
            }
            else if(isPortrait) {
                tl
                .to(['#wheel-wrap', '#wheel-center'], { bottom: "-50%", duration: 1.5, ease: "back.inOut" })
                .to('#wheel-arrow', { x: 90, y: 45, opacity: 1, duration: .75, ease: "power.Out" }, "<")
                .to('#wheel', { rotation: this.questionDegrees, duration: 3.5, ease: "back.inOut" })
                .to('#wheel', { rotation: this.data.wheel, duration: 0, ease: "back.inOut" })
                .to(['#wheel-wrap', '#wheel-center'], { bottom: "5%", delay: .25, duration: 1.5, ease: "back.inOut" })
            }
            else {
                tl
                .to(['#wheel-wrap', '#wheel-center'], { left: "-30%", duration: 1.5, ease: "back.inOut" })
                .to('#wheel-arrow', { x: 90, y: 45, opacity: 1, duration: .75, ease: "power.Out" }, "<")
                .to('#wheel', { rotation: this.questionDegrees, duration: 3.5, ease: "back.inOut" })
                .to('#wheel', { rotation: this.data.wheel, duration: 0, ease: "back.inOut" })
                .to(['#wheel-wrap', '#wheel-center'], { left: "5%", delay: .25, duration: 1.5, ease: "back.inOut" })
            }
            setTimeout(() => {
                this.questionTransIn()
            }, 5200);
        },
        questionTransIn() {
            const tl = gsap.timeline()
            if(isPortrait) {
                tl
                    .to('#left-side', { top: '38vh', duration: 1.5, ease: 'power1.inOut' })
                    setTimeout(() => {
                        this.$store.commit('handleTimer')
                    }, 1000)
            }
            else {
                tl
                    .to(['#left-side'], { left: "0%", duration: 1.5, ease: "power1.inOut" })
                    setTimeout(() => {
                        this.$store.commit('handleTimer')
                    }, 1000)
            }
        },
        transEnd() {
            this.$store.commit('handleView')
            const tl = gsap.timeline()
            tl
                .to(['#wheel-wrap', '#wheel-center'], { left: "-30%", duration: 1.5, ease: "back.inOut" })
                .to('#wheel-arrow', { opacity: 0, duration: 1 }, "<")
                .to(['#wheel-wrap', '#wheel-center'], { left: "0", delay: .25, duration: 3.5, ease: "back.inOut" })
                .to('#wheel', { rotation: 1800, duration: 3.5, ease: "back.inOut" }, "<")
                .to(['#left-side'], { left: "0%", duration: 1.5, delay: 1, ease: "power1.inOut" }, "<")
                .to('#wedge', { opacity: 1, left: "0%", duration: 1.5, ease: "power1.inOut" }, "<")
        },
        endButtonFade() {
            const tl = gsap.timeline()
            tl
                .to('#endButton', { opacity: 1, duration: 1.5, delay: 6 })
        },
        newGame() {
            const tl = gsap.timeline()
            tl
                .to(['#left-side', '#right-side'], { opacity: 0, duration: 1.5 })
            setTimeout(() => {
                this.$store.commit('handleRestart')
            }, 4000);
        }
    }

}