import gsap from 'gsap'
import motionPath from 'gsap/MotionPathPlugin'
import SplitText from 'gsap/SplitText'
import { mapState } from 'vuex'



let categoryColor = ['#5c57a5', '#2B70B8', '#008656', '#FDB614', '#E45125']


export const animations = {

    mounted() {
        gsap.registerPlugin(motionPath, SplitText)
        this.setBoard()
    },
    computed: {
        ...mapState(['question', 'category', 'categoryCorrect', 'correct', 'incorrect', 'activeSquare']),
    },
    methods: {
        // SETUP
        setBoard() {
          // set game piece
        //   gsap.set('.gamepiece', {
        //       motionPath: {
        //           path: "#motion-path",
        //           align: "#motion-path",
        //           alignOrigin: [0.5, 0.8],
        //           end: 1,
        //       }
        //   })
        //   gsap.set('path[id^="CT"]', { x: '-15px' })
        //   gsap.set('.clpIcon', {opacity: 0})
        },
        textReveal() {
          var split = new SplitText("p", {type: "words"});
          gsap.from(split.words, {
            duration: .5,
            y: 100,
            autoAlpha: 0,
            stagger: 0.05
          });
        },

        // TRIGGER
        playIntro() {
            const tl = gsap.timeline({ delay: 0.5 })
            tl
                .from('#intro', { opacity: 0, duration: 1, ease: "power1.inOut" })
        },
        playButtons() {
            const tl = gsap.timeline({ delay: 0.5 })
          tl
              .from('.howto', { opacity: 0, scale: .5, duration: .5, ease: "power1.inOut" })
              .from('.button-wrap button', { opacity: 0, scale: .5, y:"+60", stagger: .33,  duration: .5, ease: "back.out" })
        },
        playQuestion() {
            const tl = gsap.timeline({ delay: 0.5 })
            tl
              .from('.question-module', { opacity: 0, scale: .3, rotation: -10, duration: .5, ease: "power1.inOut" })
              .add(() => this.textReveal(), '<')
        },
        playStatus() {
            const tl = gsap.timeline({ delay: 0.5 })
            tl
              .from('.status-module', { opacity: 0, scale: .3, rotation: -10, duration: .5, ease: "power1.inOut" })
              .add(() => this.textReveal(), '<')
        },
        hideStatus() {
            const tl = gsap.timeline({ delay: 0.5 })
            tl
                .to('.status-module', { opacity: 0, scale: .3, rotation: 10, duration: .5, ease: "back.in" })
                .add(() => this.$store.commit('setShowStatus', false))
        },
        playBoard() {
            // const tl = gsap.timeline()
            // tl
            //     .from('g[id^="D"]', { scale: 0, opacity: 0, transformOrigin: '50%', stagger: 0.25, duration: 2, ease: "elastic.inOut" })
            //     .from('.gamepiece', { x: -100, scale: 0.3, opacity: 0, transformOrigin: '50%', duration: 1.5, ease: "elastic.out" }, '>-0.65')
            //     .to('.gamepiece', { scale: 1, duration: .15, ease: "back.in" })
            //     .to('.clpIcon', {opacity: 1})
            //     .to('#board path[id$=BG][id^=C]', {
            //         duration: 0.5,
            //         fill: 'transparent',
            //         stroke: 'transparent',
            //         ease: 'power1.inOut'
            //     }, '< - 1')
            //     .add(() => this.moveSpace(), '>')
            // this.$store.commit('handleView')

        },
        endAnimate() {
            const tl = gsap.timeline()
            tl
                .to(".gamepiece", {
                    scale: 1,
                    duration: 1,
                    delay: 0.5,
                    ease: "power1.inOut",
                    motionPath: {
                        path: "#motion-path",
                        align: "#motion-path",
                        autoRotate: false,
                        alignOrigin: [0.5, .5],
                        start: 0.4,
                        end: 1,
                    }
                })
        },
        updateSpace() {
            const xSquare = this.activeSquare.querySelector('.XSquare');
            const oSquare = this.activeSquare.querySelector('.OSquare');
            let active = this.correct.includes(this.question) ? xSquare : oSquare
            // let remove = this.correct.includes(this.question) ? `#MF${this.question}` : `#MT${this.question}`
            gsap.set(active, {
                scale: 0,
                transformOrigin: '50%',
            })
            //     console.log(remove)
            const tl = gsap.timeline()
            tl
            .to(active, {
                duration: .5,
                scale: 1,
                ease: 'back.out',
            })
            console.log(active)
            //this.$store.commit('handleView')
            //     .to(`#MQ${this.question}, ${remove}`, {
            //         duration: 1,
            //         opacity: 0,
            //         ease: 'power1.inOut'
            //     }, '<')
            //     .to(` #Q${this.question}BG`, {
            //         duration: 0.75,
            //         fill: 'transparent',
            //         stroke: 'transparent',
            //         ease: 'power1.inOut'
            //     }, '> + 0.75')
            //     .to(`#Q${this.question}`, {
            //         duration: 0.75,
            //         fill: 'white',
            //         stroke: 'white',
            //         ease: 'power1.inOut'
            //     }, '<')
        }
    }

}
