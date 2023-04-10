import gsap from 'gsap'
import { mapState } from 'vuex'

export const animations = {

    mounted() {

    },
    computed: {
        ...mapState(['question', 'correct', 'incorrect']),
    },
    methods: {
        spinWheel() {
            const tl = gsap.timeline()
            tl
                .to('#wheel', { rotation: 360, duration: 1, ease: "power1.inOut" })
                .from('#mtm', { x: -250, scale: 0.9, opacity: 0, duration: 1, ease: "back.inOut" }, '<')
        },
        introTrans() {
            const tl = gsap.timeline()
            tl
                .to('#intro', { x: -1250, duration: 1, ease: "back.in" })
                .to('#wheel', { marginLeft: "-50%", delay: .5, duration: 1, ease: "power1.inOut" }, '<')
                .to('#wheel', { rotation: 720, duration: 1, ease: "back.inOut" })
        }
    }

}