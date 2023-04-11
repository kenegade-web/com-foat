import gsap from 'gsap'
import { mapState, mapGetters } from 'vuex'

export const animations = {

    mounted() {
        gsap.set('#wheel-arrow', { x: '100%', opacity: 0 })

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
                .to('#left-side', { left: "-100%", duration: 1.33, ease: "back.inOut" })
                .to('#wedge', { left: "-120%", duration: 1.33, ease: "back.inOut" }, "<")
                .to('#wedge', { opacity: 0 })
            this.wheelTrans()
            setTimeout(() => {
                this.$store.commit('handleView')
            }, 500);
        },
        questionTransOut() {
            const tl = gsap.timeline()
            tl
                .to(['#left-side'], { left: "-100%", duration: 1.1, ease: "back.in" })
                // setTimeout(() => {
            this.wheelTrans()
                // }, 150);
            setTimeout(() => {
                this.$store.commit('handleProgress')
            }, 1000)
        },
        wheelTrans() {
            const tl = gsap.timeline()
            tl
                .to(['#wheel-wrap', '#wheel-center'], { left: "-30%", delay: .25, duration: 1.5, ease: "back.inOut" }, "<")
                .to('#wheel', { rotation: this.questionDegrees, duration: 3.5, ease: "back.inOut" })
                .to('#wheel', { rotation: this.data.wheel, duration: 0, ease: "back.inOut" })
                .to(['#wheel-wrap', '#wheel-center'], { left: "10%", delay: .25, duration: 1.5, ease: "back.inOut" })


            setTimeout(() => {
                this.questionTransIn()
            }, 5200);
        },
        questionTransIn() {
            console.log('monkeys')
            const tl = gsap.timeline()
            tl
                .to(['#left-side'], { left: "0%", duration: 1.5, ease: "power1.inOut" })
            setTimeout(() => {
                this.$store.commit('handleTimer')
            }, 1000)
        },
    }

}