import gsap from 'gsap'
import motionPath from 'gsap/MotionPathPlugin'
import { mapState } from 'vuex'

const spaces = {
    s0: 1, s1: 0.9000, s2: 0.8560, s3: 0.8120,
    s4: 0.7230, s5: 0.6790, s6: 0.6350,
    s7: 0.5440, s8: 0.5000, s9: 0.4560,
    s10: 0.3665, s11: 0.3225, s12: 0.2785,
    s13: 0.1875, s14: 0.1435, s15: 0.0995, s16: 0
}

let categoryColor = ['#5c57a5', '#2B70B8', '#008656', '#FDB614', '#E45125']

let categoryColorX = ['#683eff', '#1f69ff', '#00bb5d', '#ffc21c', '#ff600a']

export const animations = {

    mounted() {
        gsap.registerPlugin(motionPath)
        this.setBoard()
    },
    computed: {
        ...mapState(['question', 'category', 'categoryCorrect', 'correct', 'incorrect']),
    },
    methods: {
        // SETUP
        setBoard() {
            gsap.set('.game-board', {opacity: 0})
            gsap.set('.background-module .video', {opacity: 0})
            // set game piece
            // gsap.set('#device', {
            //     motionPath: {
            //         path: "#motion-path",
            //         align: "#motion-path",
            //         alignOrigin: [0.5, 0.8],
            //         end: 1,
            //     }
            // })
            // gsap.set('path[id^="CT"]', { x: '-15px' })
            // gsap.set('.clpIcon', {opacity: 0})
        },

        // TRIGGER
        playIntro() {
            const tl = gsap.timeline({delay: 0.25})
            tl
                .from('.background-module .bg', { scale: 1.25, opacity: 0.75, duration: 1.5, ease: 'circ.out' })
                .from('#intro', { opacity: 0, duration: 1, ease: "power1.inOut" }, '< +1')
        },
        playNext() {
            const tl = gsap.timeline()
            gsap.set('.howto section', {opacity: 0})
            tl.to('.howto section', {opacity: 1, duration: 1})
        },
        playBoard() {
            const tl = gsap.timeline()
            tl
                .to('.background-module .over', {opacity: 0, duration: 1, ease: 'power2.out'})
                .to('.background-module .video', {opacity: 1, duration: 1, ease: 'power2.out'}, '<')
                .to('.main-screen footer img', {opacity: 0, duration: 1, ease: 'power2.out'}, '<')
                // tl
            //     .from('g[id^="D"]', { scale: 0, opacity: 0, transformOrigin: '50%', stagger: 0.25, duration: 2, ease: "elastic.inOut" })
            //     .from('#device', { x: -100, scale: 0.3, opacity: 0, transformOrigin: '50%', duration: 1.5, ease: "elastic.out" }, '>-0.65')
            //     .to('#device', { scale: .85, duration: .15, ease: "back.in" })
            //     .to('.clpIcon', {opacity: 1})
            //     .to('#board path[id$=BG][id^=C]', {
            //         duration: 0.5,
            //         fill: 'transparent',
            //         stroke: 'transparent',
            //         ease: 'power1.inOut'
            //     }, '< - 1')
            //     .add(() => this.moveSpace(), '>')

        },
        playQuestion() {
            console.log('playQ')
            const tl = gsap.timeline()
            tl
                .to('.background-module .over', {opacity: 1, duration: 1, ease: 'power2.out'}, '<')
                .to('.background-module .video', {opacity: 0, duration: 1, ease: 'power2.out'}, '<')
                .to('.main-screen footer img', {opacity: 1, duration: 1, ease: 'power2.out'}, '<')
                .to('.game-board', {opacity: 1, duration: 1, ease: 'power2.out'}, '+0.5')
        },
        endAnimate() {
            const tl = gsap.timeline()
            tl
                .to("#device", {
                    scale: .85,
                    duration: 1,
                    delay: 0.5,
                    ease: "power1.inOut",
                    motionPath: {
                        path: "#motion-path",
                        align: "#motion-path",
                        autoRotate: false,
                        alignOrigin: [0.5, 0.85],
                        start: 0.4,
                        end: 1,
                    }
                })
        },
        moveSpace() {
            let start = spaces[`s${this.question - 1}`]
            let stop = spaces[`s${this.question}`]
                // let active = this.categoryCorrect.includes(this.category - 1) ? `#C${this.category}BG` : null
            let catComplete = this.categoryCorrect.includes(this.category - 1)
            console.table([this.categoryCorrect, this.category, this.categoryCorrect.includes(this.category - 1)])
            const tl = gsap.timeline()
            tl
                .to("#device", {
                    scale: .85,
                    duration: 1,
                    delay: 0.5,
                    ease: "power1.inOut",
                    motionPath: {
                        path: "#motion-path",
                        align: "#motion-path",
                        autoRotate: false,
                        alignOrigin: [0.5, 0.85],
                        start: start,
                        end: stop,
                    }
                })
                .to(`#Q${this.question}`, {
                    duration: 1,
                    // fill: categoryColor[this.category - 1],
                    // stroke: categoryColor[this.category - 1],
                    ease: 'power1.inOut'
                }, '> -0.75')
                .to(`#MQ${this.question}`, {
                    duration: 1,
                    // fill: categoryColor[this.category - 1],
                    ease: 'power1.inOut'
                }, '> -0.75')
                .to(`#Q${this.question}BG`, {
                    duration: 1,
                    // fill: '#faf8ff',
                    ease: 'power1.inOut'
                }, '<')

                // .to(`#D6 #score #S${this.category - 1}, #D6 #score #S${this.category - 1}BG`, {
                //     duration: 1,
                //     fill: catComplete && categoryColorX[this.category - 2],
                //     stroke: catComplete && categoryColorX[this.category - 2],
                //     ease: 'power1.inOut'
                // }, '<')
                // .to(`#D6 #score #S${this.category - 1}`, {
                //     duration: 1,
                //     fill: !catComplete && categoryColor[this.category - 2],
                //     stroke: !catComplete && categoryColor[this.category - 2],
                //     ease: 'power1.inOut'
                // }, '<')
                // .to(`#D6 #score #S${this.category - 1}BG`, {
                //     duration: 1,
                //     fill: !catComplete && 'white',
                //     ease: 'power1.inOut'
                // }, '<')
                .to(`#D${this.category} path:not(.bg)`, {
                    duration: 1,
                    fill: 'white',
                    stroke: 'white',
                    ease: 'power1.inOut'
                }, '<')
                .to(`#D${this.category} path.bg`, {
                    duration: 1,
                    fill: 'transparent',
                    ease: 'power1.inOut'
                }, '<')
                .to(`#C${this.category}`, {
                    duration: 1,
                    fill: 'white',
                    stroke: 'white',
                    // fill: categoryColor[this.category - 1],
                    // stroke: categoryColor[this.category - 1],
                    ease: 'power1.inOut'
                }, '<')
                .to(`#CT${this.category}`, {
                    duration: 1,
                    fill: categoryColor[this.category - 1],
                    ease: 'power1.inOut'
                }, '<')
                .add(() => this.$store.commit('handleView'), '> +0.5')
        },
        updateSpace() {
            let active = this.correct.includes(this.question) ? `#MT${this.question}` : `#MF${this.question}`
            let remove = this.correct.includes(this.question) ? `#MF${this.question}` : `#MT${this.question}`
                console.log(active)
                console.log(remove)
            const tl = gsap.timeline()
            tl
                .to(active, {
                    delay: 1,
                    duration: 1,
                    fill: 'white',
                    opacity: 1,
                    ease: 'power1.inOut'
                })
                .to(`#MQ${this.question}, ${remove}`, {
                    duration: 1,
                    opacity: 0,
                    ease: 'power1.inOut'
                }, '<')
                .to(` #Q${this.question}BG`, {
                    duration: 0.75,
                    fill: 'transparent',
                    stroke: 'transparent',
                    ease: 'power1.inOut'
                }, '> + 0.75')
                .to(`#Q${this.question}`, {
                    duration: 0.75,
                    fill: 'white',
                    stroke: 'white',
                    ease: 'power1.inOut'
                }, '<')
        }
    }

}
