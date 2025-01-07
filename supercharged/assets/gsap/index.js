import gsap from 'gsap'
import Draggable from 'gsap/Draggable'
gsap.registerPlugin(Draggable)
import { mapState } from 'vuex'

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
        ...mapState(['question', 'correct', 'incorrect', 'end','round1Trans']),
    },
    methods: {
        setTitle() {
            gsap.set(['.title-graphic'], { scale: 0 , opacity: 0, rotation: -30, transformOrigin: "center center" })
            gsap.set(['button.primary'], { opacity: 0  })
            gsap.to('button.primary', { delay: .5,  opacity: 1, duration: 1.1 })
            // const tl = gsap.timeline()
            // tl
            //     .to('.title-graphic', { scale: 1, rotation: 0, delay: .5, opacity: 1, duration: 1.1, ease: "back.out" })
        },
        titleIn() {
            gsap.set(['button.primary'], { opacity: 0  })
            const tl = gsap.timeline()
            tl
                .to('.title-graphic', { scale: 1, rotation: 0, delay: .5, opacity: 1, duration: 2, ease: "back.out" })
                .to('button.primary', { opacity: 1, duration: 1.1 },"<2")
        },
        introIn() {
            gsap.set(['#intro header', '#intro section'], { scale: .75 , opacity: 0 })
            gsap.set(['#intro footer'], { opacity: 0 })
            const tl = gsap.timeline()
            tl
                .to(['#intro header', '#intro section'], {  scale: 1, opacity: 1.5, duration: 1.1, ease: "strong.inOut" })
                .to(['#intro footer'], { delay: 1.5, opacity: 1.5, duration: 1.1 })
                           
        },
        introTrans() {
            const tl = gsap.timeline()
            tl
                .to('#intro header', { scale: 0, duration: 1.1, ease: "back.in" },"<")
                .to('#intro section', { scale: 0, duration: 1.1, ease: "back.in" },"<")
                .to('#intro footer', { scale: 0, duration: 1.1, ease: "back.in" },"<")
                .then(() => {
                this.$store.commit('handleView')
                })          
            this.$store.dispatch("audio/handleAudio", {
                mode: "play",
                audioId: "transWhoosh",
            });
        },
        gameTrans() {
            const tl = gsap.timeline()
            tl
                .to('#howTo header', { scale: 0, duration: 1.1, ease: "back.in" },"<")
                .to('#howTo section', { scale: 0, duration: 1.1, ease: "back.in" },"<")
                .to('#howTo footer', { scale: 0, duration: 1.1, ease: "back.in" },"<")
                .then(() => {
                this.$store.commit('handleView')
            })               
        },
        howToIn() {
            gsap.set(['#howTo img', '#howTo header'], { scale: 0 , rotation: -30, transformOrigin: "center center" })
            gsap.set(['#howTo p', '#howTo button'], { opacity: 0  })
            const tl = gsap.timeline()
            tl
                .to(['#howTo header','#howTo img'], { scale: 1, rotation: 0, stagger: .25, duration: 1.1, ease: "back.out" },"<")
                .to(['#howTo p', '#howTo button'], { opacity: 1, duration: 1.1 },"<2")
        },
        interIn() {
            gsap.set(['#success','#interstitial'], { opacity: 0, scale: 0  })
            const tl = gsap.timeline()
            tl
                .to('#success', { scale: 1,  opacity: 1, duration: 1.1, ease: "back.out" })
                .then(() => {
                    setTimeout(() => {
                        this.$store.commit('handleSuccess')
                        tl.to(['#interstitial'], { scale: 1, opacity: 1, delay: 5, duration: 1.1, ease: "back.out" })
                    }, 3000);
                })
                               
        },

        interOut() {
            const tl = gsap.timeline()
            tl.to('#interstitial', { scale: 0, duration: 1.1, ease: "back.in" })
                .then(() => {
                    this.$store.commit('handleView')
                })
        },
        modalIn() {
            const tl = gsap.timeline()
             tl
               .to('.modal', { scale: 1, duration: 1.1, ease: "back.out" })
                .then(() => {
                // this.$store.commit('handleView')
            })               
        },
        modalTrans() {
            if (this.round1Trans) {
                setTimeout(() => {
                        this.$store.commit('handleAI')
                    }, 900);
                const tl = gsap.timeline()
                tl
                .to('.modal', { opacity: 0, duration: 1.1, ease: "back.out" })
                .then(() => {
                    this.$store.commit('handleRound1Trans')
                    this.$store.commit('resetCounter', 20)
                    setTimeout(() => {
                        this.modalTrans()
                    }, 3000);
                })               
            } else {
                const tl = gsap.timeline()
                tl
                .to('.modal', { opacity: 1, duration: 1.1})
                .then(() => {
                    this.$store.commit('handleAI')
                    setTimeout(() => {
                        gsap.to('.modal', { scale: 0, duration: 1.1, ease: "back.in" })
                        this.$store.commit("setPause")
                        this.$store.dispatch("startCounter");
                    }, 2000);
                })               
            }
        },
        outroIn() {
            gsap.set(['#success','#fail', '#outro', 'footer'], { opacity: 0, scale: 0  })
            const tl = gsap.timeline()
            tl
                .to(['#success', '#fail'], { scale: 1,  opacity: 1, duration: 1.1, ease: "back.out" })
                .then(() => {
                    setTimeout(() => {
                        // this.$store.commit('handleSuccess')
                        tl.to(['#outro', 'footer'], { scale: 1, opacity: 1, stagger: .25, duration: 1.1, ease: "back.out" })
                    }, 300);
                })
                               
        },
    }

}