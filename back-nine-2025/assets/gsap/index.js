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
        }
    }

}
