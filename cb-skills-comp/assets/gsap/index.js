import gsap from 'gsap'
import Draggable from 'gsap/Draggable'
import InertiaPlugin from 'gsap/InertiaPlugin'
import drawSVG from 'gsap/DrawSVGPlugin'
import Flip from 'gsap/Flip'
gsap.registerPlugin(Draggable, InertiaPlugin, drawSVG, Flip)
import { mapState } from 'vuex'

export const animations = {
    computed: { ...mapState(['targets', 'throws', 'firstTime', 'rows', 'gameStop', 'transitionPoint', 'golfVideo']) },
    mounted() {
        this.setIntro()
        window.gsap = gsap
    },

    methods: {
        setIntro() {
            gsap.set('.intro-module', { x: '-100%'})
            this.playIntro()
        },
        playIntro() {
            const tl = gsap.timeline()
            tl.to('.intro-module', { x: 0, duration: 1, ease: 'sine' }, '0.5')
              .to('.modal-bg', { x: 75, duration: 2, ease: 'power.inOut' }, '< 1')
        },
        playCadE() {
            gsap.set('.vertical-modal', { opacity: 0 })
            gsap.set('.vertical-modal>.modal', { y: "+100%", scale: 0})
            const tl = gsap.timeline()
            tl.to('.vertical-modal', { opacity: 1, duration: .25, ease: 'sine' }, '0.5')
              .to('.vertical-modal>.modal', { y: "0%", scale: 1, duration: .75, ease: 'back.out' }, '< .25')
        },
        hideCadE() {
            gsap.to('.vertical-modal', { duration: .5, opacity: 0, delay: .5, onComplete: () => this.$store.commit('showCadE', false)  })
            gsap.to('.vertical-modal>.modal', { duration: .5, y: "+50%", scale: 0,  ease: 'back.in', onComplete: () => this.$store.commit('handleView')  })
            gsap.to('.vertical-modal', { duration: 0, bottom: '-100%'}) // fix pointer event
        },

        showModal() {
            gsap.set('.vertical-modal', { opacity: 0 })
            gsap.set('.vertical-modal>.modal', { y: "+100%", scale: 0})
            const tl = gsap.timeline()
            tl.to('.vertical-modal', { opacity: 1, duration: .25, ease: 'sine' }, '0.5')
              .to('.vertical-modal>.modal', { y: "0%", scale: 1, duration: .75, ease: 'back.out' }, '< .25')
        },
        hideModal() {
            gsap.to('.vertical-modal', { duration: .5, opacity: 0, delay: .5 })
            gsap.to('.vertical-modal>.modal', { duration: .5, y: "+50%", scale: 0,  ease: 'back.in', onComplete: () => this.$store.commit('handleView') })
            // gsap.to('.vertical-modal', { duration: 0, bottom: '-100%'}) // fix pointer event
        },
        hideEndModal() {
            gsap.to('.vertical-modal', { duration: .5, opacity: 0, delay: .5 })
            gsap.to('.vertical-modal>.modal', { duration: .5, y: "+50%", scale: 0, ease: 'back.in', onComplete: () => this.$store.commit('showResult', false) })
            setTimeout(() => {
                this.$store.commit('handleView')
            }, 2000);
            // gsap.to('.vertical-modal', { duration: 0, bottom: '-100%'}) // fix pointer event
        },

        // x_x
        playGolfVideo() {
            if(this.golfVideo) {
                gsap.set('.golfVideo-module', {opacity: 0})
                gsap.to('.golfVideo-module', {opacity: 1, delay: 1, duration: 2})
            } else {
                gsap.set('.golfVideo-module', {opacity: 1})
                gsap.to('.golfVideo-module', {opacity: 0, delay: 1, duration: 2})
            }

        },
        //

        playVideo() {
            gsap.set('.video', { opacity: 0 })
            gsap.to('#formModal', { opacity: 0, duration: 1.5, ease: 'sine' })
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
            window.innerWidth > 800 && gsap.set('.fb-logo', { left: '30%' })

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
        fadeVideo() {
            let videoFrame = document.querySelector('.video-modal')
            videoFrame && gsap.to(videoFrame, { opacity: 0, duration: 0.5, ease: 'sine', onComplete: () => this.$store.commit('transitionSceneIn') })
        },
        transitionCoverIn() {
            const transitionCover = document.querySelector('.bg-transition')
            transitionCover && gsap.to(transitionCover, { opacity: 1, duration: 0.5, ease: 'sine',  onComplete: () => this.$store.commit('transitionSceneOut') })
        },
        
        transitionCoverOut() {
            const transitionCover = document.querySelector('.bg-transition')
            transitionCover && gsap.to(transitionCover, { opacity: 0, duration: 0.5, ease: 'sine' })
        },

        playResponse() {
            gsap.set('.modal, .modal header, .modal section, .modal footer ', { opacity: 0, y: '10%' })
            gsap.set('.modal header, .modal section, .modal footer ', { opacity: 0 })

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
            gsap.set(title, { opacity: 0 })
            gsap.to('.top', { opacity: 1 })
            gsap.to(title, { opacity: 1, duration: 0.5, delay: 0.5, ease: 'sine' })
        },

        playForm() {
            const tl = gsap.timeline()
            tl.to('.ren-logo', { opacity: 1, duration: 1, ease: 'sine' }, '0.5')
                .to('.fb-logo', { y: 0, scaleX: 1, opacity: 1, duration: 1, ease: 'elastic.inOut' }, '< + 2')
        },
        playBgIn() {
            gsap.set('.bg-game', { opacity: 1 })
            gsap.set('.aim-module', { opacity: 0 })

            const tl = gsap.timeline()
            tl.to('.bg-main', { opacity: 0, delay: 0.25, duration: 0.25, ease: 'sine' })
                .to('.aim-module', { opacity: 1, duration: 0.25, ease: 'sine' }, '<')
        },
        playBgOut() {
            const tl = gsap.timeline()
            tl.to('.game-module, .aim-module', { opacity: 0, duration: 0.25, ease: 'sine' })
                .to('.bg-main', { opacity: 1, duration: 0.25, ease: 'sine' }, '<')
                .to('.bg-game', { opacity: 1 })
        },
        playSummary() {
            const tl = gsap.timeline()
            tl.to('.arena-area, .target-area, .aim-module', { opacity: 0, duration: 0.25, ease: 'sine', pointerEvents: 'none' })
                .to('.summary', { opacity: 1, y: '40%', scale: 1, duration: 0.5, ease: 'sine' })
        },
        playHalftime() {
            const tl = gsap.timeline()
            tl.to('.game-module, .aim-module', { opacity: 0, duration: 0.25, ease: 'sine' })
                .to('.bg-main', { opacity: 1, duration: 0.25, ease: 'sine' }, '<')
                .to('.bg-game', { opacity: 1 })
        },
        playOutro() {
            const tl = gsap.timeline()
            tl.to('.game-module, .aim-module', { opacity: 0, duration: 0.25, ease: 'sine' })
                .to('.bg-main', { opacity: 1, duration: 0.25, ease: 'sine' }, '<')
        },

    }
}