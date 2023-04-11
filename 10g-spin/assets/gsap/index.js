import gsap from 'gsap'
import { mapState, mapGetters } from 'vuex'

export const animations = {

    mounted() {
        gsap.set('#wheel-arrow', {x: '100%', opacity: 0})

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
                .to('#wheel', { rotation: this.questionDegrees, duration: 3, ease: "back.inOut" })
                .to('#wheel', { rotation: this.data.wheel, duration: 0, ease: "back.inOut" })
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
        wheelTrans() {
            const tl = gsap.timeline()
            tl
                .to('#question-mod', { left: 0, duration: 1, ease: "back.in" })
                .to('#wheel-wrap, #wheel-center', { left: "-35%", delay: .5, duration: 1, ease: "power1.inOut" }, "<")
                .to('.left', { left: "-25%", duration: 1, ease: "power1.inOut" }, "<")
                .to('#wheel-arrow', { x: 0, duration: 1, ease: "power1.inOut" }, "<")
                .to('#wheel-arrow', { opacity: 1, delay: 0.5, duration: 0.5, ease: "power1.inOut" }, "<")
                .to('#wheel', { rotation: this.questionDegrees, duration: 3, ease: "back.inOut" })
                .to('#wheel', { rotation: this.data.wheel, duration: 0, ease: "back.inOut" })
                .to('#wheel-wrap, #wheel-center', { left: "10%", delay: .5, duration: 1, ease: "power1.inOut" })
                .to('.left', { left: 0, duration: 1, ease: "power1.inOut" }, '<')
                // .to('#wheel-arrow', { opacity: 0, duration: 1, ease: "power1.inOut" }, "<")
                // .to('#wheel-arrow', { x: '100%', duration: 0, ease: "power1.inOut" })
                setTimeout(() => {
                this.questionTrans()
            }, 5000);

        },
        questionTrans() {
            const tl = gsap.timeline()
            tl
                .to('#question-mod', { left: "0%", duration: 1, ease: "power1.inOut" })
        }
    }

}