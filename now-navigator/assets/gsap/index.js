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
        isLandscape && console.log('isLandscape')
        isPortrait && console.log('isPortrait')
        isShortLandscape && console.log('isShortLandscape')
    },
    computed: {
        ...mapGetters({ data: 'questionData' }),
        ...mapState(['question', 'correct', 'incorrect', 'end','selectedCharacter']),
        selectedIndex() {
            // return 2
            return this.selectedCharacter.position
        },
        characterWrapWidth() {
            return document.getElementById('firstCharacters').offsetWidth*2
        },
        characterWidth() {
            return document.getElementById('firstCharacters').offsetWidth/13
        },
        selectedCharacterOffset() {
            return  (this.characterWidth*this.selectedIndex) - (this.characterWidth/10)
        },
        characterBaselineLeft() {
            return this.characterWrapWidth - window.innerWidth
        },
        characterOffsetLeft() {
            return this.characterBaselineLeft - this.characterWrapWidth 
        },
        backgroundWidth() {
            return (document.getElementById('park-bg').offsetWidth)*1.25
        },
        selectedBackgroundOffset() {
            return (this.characterWidth*this.selectedIndex)
        },
        backgroundBaselineRight() {
            return this.backgroundWidth - window.innerWidth
        },
        backgroundOffsetRight() {
            return this.backgroundBaselineRight + this.backgroundWidth 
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
            const tl = gsap.timeline()
            tl
                .to('#intro header', { scale: 0, duration: 1.1, ease: "back.in" },"<")
                .to('#intro section', { scale: 0, duration: 1.1, ease: "back.in" },"<")
                .to('#intro footer', { scale: 0, duration: 1.1, ease: "back.in" },"<")
                .to('#introCharacters', { scale: 0, y: "+50vh", duration: 1, ease: "back.in" }, "<")
                .then(() => {
                this.$store.commit('handleView')
            })               
        },
        charactersLeft() {
            const tl = gsap.timeline()
            if(isPortrait) {
                tl
                .fromTo('.character-wrap#firstCharacters', { marginLeft: this.characterBaselineLeft+'px' }, { marginLeft: this.characterOffsetLeft+'px', duration: .75, ease: "none"})
                .fromTo('.character-wrap#firstCharacters', { marginLeft: this.characterBaselineLeft+'px',}, { marginLeft: this.characterOffsetLeft+'px',  duration: 1,  ease:"none",})
                    .fromTo('.character-wrap#firstCharacters', { marginLeft: this.characterBaselineLeft + 'px' }, { marginLeft: -this.selectedCharacterOffset + 'px', duration: 2.25, ease: "back.out" })
                    // .to('#background', { marginmarginLeft: "100vw", duration: 1.33, ease: "back.inOut" })
            //         .to('#left-side', { top: "100%", duration: 1.33, ease: "back.inOut" })
            //         .to('#wedge', { bottom: "-120%", duration: 1.33, ease: "back.inOut" }, "<")
            //         .to('#wedge', { opacity: 0 })
            //         this.wheelTrans()
            //         setTimeout(() => {
            //             this.$store.commit('handleView')
            //         }, 700);
            }
            else {
                tl
                .fromTo('.character-wrap#firstCharacters', { marginLeft: this.characterBaselineLeft+'px' }, { marginLeft: this.characterOffsetLeft+'px', duration: .75, ease: "none"})
                .fromTo('.character-wrap#firstCharacters', { marginLeft: this.characterBaselineLeft+'px',}, { marginLeft: this.characterOffsetLeft+'px',  duration: 1,  ease:"none",})
                    .fromTo('.character-wrap#firstCharacters', { marginLeft: this.characterBaselineLeft + 'px' }, { marginLeft: -this.selectedCharacterOffset + 'px', duration: 2.25, ease: "back.out" })
                
                // .to('#background', { marginmarginLeft: "-14650px", duration: .5, ease:"power2.out"})
                    //this.wheelTrans()
                    // setTimeout(() => {
                    //     this.$store.commit('handleView')
                    // }, 700);
                }
        },
        backgroundRight() {
            const tl = gsap.timeline()
            if(isPortrait) {
                tl
                    .fromTo('#background', { marginRight: 0 }, { marginRight: this.backgroundBaselineRight +'px', duration: 1, ease: "none"})
                    .fromTo('#background',  { marginRight: 0 }, {marginRight: this.backgroundBaselineRight +'px', duration: 1,  ease:"none",})
                    .fromTo('#background', { marginRight: this.backgroundBaselineRight +'px' }, { marginRight: this.selectedBackgroundOffset+'px', duration: 1.75, ease:"back.out"})
                // .to('#background', { marginmarginLeft: "100vw", duration: 1.33, ease: "back.inOut" })
                //         .to('#left-side', { top: "100%", duration: 1.33, ease: "back.inOut" })
            //         .to('#wedge', { bottom: "-120%", duration: 1.33, ease: "back.inOut" }, "<")
            //         .to('#wedge', { opacity: 0 })
            //         this.wheelTrans()
            //         setTimeout(() => {
                //             this.$store.commit('handleView')
                //         }, 700);
            }
            else {
                tl
                    .fromTo('#background', { marginRight: 0 }, { marginRight: this.backgroundBaselineRight +'px', duration: 1, ease: "none"})
                    .fromTo('#background',  { marginRight: 0 }, {marginRight: this.backgroundBaselineRight +'px', duration: 1,  ease:"none",})
                    .fromTo('#background', { marginRight: this.backgroundBaselineRight +'px' }, { marginRight: this.selectedBackgroundOffset+'px', duration: 1.75, ease:"back.out"})
                    // .to('#background', { marginLeft: "-14650px", duration: .5, ease:"power2.out"})
                    //this.wheelTrans()
                    // setTimeout(() => {
                    //     this.$store.commit('handleView')
                    // }, 700);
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
                .to(['#left-side'], { marginLeft: "-100%", duration: .8, ease: "back.in" })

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
                .to(['#wheel-wrap', '#wheel-center'], { marginLeft: "-45%", duration: 1.5, ease: "back.inOut" })
                .to('#wheel-arrow', { x: 55, y: 45, opacity: 1, duration: .75, ease: "power.Out" }, "<")
                .to('#wheel', { rotation: this.questionDegrees, duration: 3.5, ease: "back.inOut" })
                .to('#wheel', { rotation: this.data.wheel, duration: 0, ease: "back.inOut" })
                .to(['#wheel-wrap', '#wheel-center'], { marginLeft: "5%", delay: .25, duration: 1.5, ease: "back.inOut" })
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
                .to(['#wheel-wrap', '#wheel-center'], { marginLeft: "-30%", duration: 1.5, ease: "back.inOut" })
                .to('#wheel-arrow', { x: 90, y: 45, opacity: 1, duration: .75, ease: "power.Out" }, "<")
                .to('#wheel', { rotation: this.questionDegrees, duration: 3.5, ease: "back.inOut" })
                .to('#wheel', { rotation: this.data.wheel, duration: 0, ease: "back.inOut" })
                .to(['#wheel-wrap', '#wheel-center'], { marginLeft: "5%", delay: .25, duration: 1.5, ease: "back.inOut" })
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
                    .to(['#left-side'], { marginLeft: "0%", duration: 1.5, ease: "power1.inOut" })
                    setTimeout(() => {
                        this.$store.commit('handleTimer')
                    }, 1000)
            }
        },
        transEnd() {
            this.$store.commit('handleView')
            const tl = gsap.timeline()
            tl
                .to(['#wheel-wrap', '#wheel-center'], { marginLeft: "-30%", duration: 1.5, ease: "back.inOut" })
                .to('#wheel-arrow', { opacity: 0, duration: 1 }, "<")
                .to(['#wheel-wrap', '#wheel-center'], { marginLeft: "0", delay: .25, duration: 3.5, ease: "back.inOut" })
                .to('#wheel', { rotation: 1800, duration: 3.5, ease: "back.inOut" }, "<")
                .to(['#left-side'], { marginLeft: "0%", duration: 1.5, delay: 1, ease: "power1.inOut" }, "<")
                .to('#wedge', { opacity: 1, marginLeft: "0%", duration: 1.5, ease: "power1.inOut" }, "<")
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