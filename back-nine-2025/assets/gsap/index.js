import gsap from 'gsap'
import { mapState } from 'vuex'

export const animations = {

    mounted() {
        this.setBoard()
    },
    computed: {
        ...mapState(['view', 'howto']),
    },
    methods: {
        // SETUP
        setBoard() {
            gsap.set('.game-board', {opacity: 0})
            gsap.set('.background-module .video', {opacity: 0})
        },

        // TRIGGER
        playIntro() {
            const tl = gsap.timeline({delay: 0.25})
            tl
                .from('.background-module .bg', { scale: 1.25, opacity: 0.75, duration: 1.5, ease: 'circ.out' })
                .from('#intro', { opacity: 0, duration: 1, ease: "power1.inOut" }, '< +1')
        },
        playHowto() {
            const tl = gsap.timeline()
            gsap.set('.howto section', {opacity: 0})
            tl.to('.howto section', {opacity: 1, duration: 1})

        },
        playBoard() {
            const tl = gsap.timeline()
            if(this.howto === true) {
                tl
                    .to('.background-module .over', {opacity: 0, duration: 1, ease: 'power2.out'}, '<')
                    .to('.background-module .video', {opacity: 1, duration: 1, ease: 'power2.out'}, '<')
                    .to('.main-screen footer img', {opacity: 0, duration: 1, ease: 'power2.out'}, '<')
            }

        },
        playNext() {
            const tl = gsap.timeline()
            tl
                .to('.background-module .over', {opacity: 0, duration: 1, ease: 'power2.out'})
                .to('.background-module .video', {opacity: 1, duration: 1, ease: 'power2.out'}, '<')
                .to('.main-screen footer img', {opacity: 0, duration: 1, ease: 'power2.out'}, '<')
        },
        playPreNext() {
            const tl = gsap.timeline()
            gsap.set('.background-module .video', {opacity: 0})
            tl
                .to('.game-board', {opacity: 0, duration: 0.5, ease: 'power2.out'})
        },
        playQuestion() {
            const tl = gsap.timeline()
            tl
                .to('.background-module .over', {opacity: 1, duration: 1, ease: 'power2.out'}, '<')
                .to('.background-module .video', {opacity: 0, duration: 1, ease: 'power2.out'}, '<')
                .to('.main-screen footer img', {opacity: 1, duration: 1, ease: 'power2.out'}, '<')
                .to('.game-board', {opacity: 1, duration: 1, ease: 'power2.out'}, '+0.5')
        },
        playWrong() {
            const tl = gsap.timeline()
            tl
                .from('.result .wrong-x', {opacity: 0, scale: 0.65, duration: 1, ease: 'bounce.out', delay: 0.25})
        },
        playCaddy() {
            const tl = gsap.timeline()
            tl
                .from('.caddy', {opacity: 0, scale: 0.65, duration: 1, ease: 'power4.out'})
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
    }

}
