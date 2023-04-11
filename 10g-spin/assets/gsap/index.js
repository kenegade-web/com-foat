import gsap from 'gsap'
import { mapState, mapGetters } from 'vuex'

export const animations = {

    mounted() {

    },
    computed: {
        ...mapGetters({ data: 'questionData' }),
        ...mapState(['question', 'correct', 'incorrect']),
        questionDegrees() {
            return parseInt(this.data.wheel + 1440)
        }
    },
    methods: {
        spinWheel() {
            const tl = gsap.timeline()
            tl
                .to('#wheel', { rotation: 360, duration: 1, ease: "power1.inOut" })
                .from('#mtm', { x: -250, scale: 0.9, opacity: 0, duration: 1, ease: "back.inOut" }, '<')
        },
        introTrans() {
            console.log('degrees:' + this.questionDegrees)
            const tl = gsap.timeline()
            tl
                .to('#intro', { x: -1250, duration: 1, ease: "back.in" }, )
            this.wheelTrans()
            setTimeout(() => {
                this.$store.commit('handleView')
            }, 1000);
        },
        questionTransOut() {
            const tl = gsap.timeline()
            tl
                .to('#question-mod', { left: "-100%", duration: .8, ease: "back.in" })
            setTimeout(() => {
                this.wheelTrans()
            }, 750);
            setTimeout(() => {
                this.$store.commit('handleProgress')
            }, 700)
        },
        wheelTrans() {
            const tl = gsap.timeline()
            tl
                .to(['#wheel-wrap', '#wheel-center'], { left: "25%", delay: .5, duration: 1, ease: "power1.inOut" }, "<")
                .to('#wheel', { rotation: this.questionDegrees, duration: 3, ease: "back.inOut" })
                .to('#wheel', { rotation: this.data.wheel, duration: 0, ease: "back.inOut" })
                .to(['#wheel-wrap', '#wheel-center'], { left: "50%", delay: .5, duration: 1, ease: "power1.inOut" })
            setTimeout(() => {
                this.questionTransIn()
            }, 5000);
        },
        questionTransIn() {
            const tl = gsap.timeline()
            tl
                .to('#question-mod', { left: "0%", duration: 1, ease: "power1.inOut" })
            setTimeout(() => {
                this.commit('handleTimer')
            }, 1100)
        },
    }

}