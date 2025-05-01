import gsap from 'gsap'
import motionPath from 'gsap/MotionPathPlugin'
import SplitText from 'gsap/SplitText'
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
        gsap.registerPlugin(motionPath, SplitText)
        this.setBoard()
    },
    computed: {
        ...mapState(['question', 'category', 'categoryCorrect', 'correct', 'incorrect']),
    },
    methods: {
        // SETUP
        setBoard() {
          // set game piece
          gsap.set('.gamepiece', {
              motionPath: {
                  path: "#motion-path",
                  align: "#motion-path",
                  alignOrigin: [0.5, 0.8],
                  end: 1,
              }
          })
          gsap.set('path[id^="CT"]', { x: '-15px' })
          gsap.set('.clpIcon', {opacity: 0})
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
                .from('#mtm', { y: 20, scale: 0.5, rotation: -35,  opacity: 0, duration: 1, ease: "back.inOut" }, '<')
        },
        hideIntro() {
            const tl = gsap.timeline({ delay: 0.25 })
            tl
                .fromTo('#intro', { y: 20, scale: 0.5, rotation: -35,  opacity: 0,  duration: 1, ease: "back.inOut" }, {y: 0, scale: 1, rotation: 0, opacity: 1, duration: 1, ease: "back.inOut" }, '>')
                // .add(()=>{this.$store.commit('setUser', this.entry)})ion: 1, ease: "back.inOut" }, '<')
        },
        playButtons() {
            const tl = gsap.timeline({ delay: 0.5 })
            tl
              .from('.button-wrap button', { opacity: 0, scale: .5, y:"+60", stagger: .5,  duration: .75, ease: "back.out" })
        },
      playQuestion() {
        setTimeout(() => { this.$store.dispatch("audio/handleAudio", { mode: "play", audioId: "fly_in" }) }, 500)
            const tl = gsap.timeline({ delay: 0.5 })
            tl
              .from('.question-module', { opacity: 0, scale: .3, rotation: -10, duration: .5, ease: "power1.inOut" })
              .add(() => this.textReveal(), '<')
      },
      playBoard() {
            setTimeout(() => { this.$store.dispatch("audio/handleAudio", { mode: "play", audioId: "pop_sound" }) }, 1000)
            const tl = gsap.timeline()
            tl
                .from('g[id^="D"]', { scale: 0, opacity: 0, transformOrigin: '50%', stagger: 0.25, duration: 2, ease: "elastic.inOut" })
                .from('.gamepiece', { x: -100, scale: 0.3, opacity: 0, transformOrigin: '50%', duration: 1.5, ease: "elastic.out" }, '>-0.65')
                .to('.gamepiece', { scale: 1, duration: .15, ease: "back.in" })
                .to('.clpIcon', {opacity: 1})
                .to('#board path[id$=BG][id^=C]', {
                    duration: 0.5,
                    fill: 'transparent',
                    stroke: 'transparent',
                    ease: 'power1.inOut'
                }, '< - 1')
                .add(() => this.moveSpace(), '>')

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
        moveSpace() {
            let start = spaces[`s${this.question - 1}`]
            let stop = spaces[`s${this.question}`]
                // let active = this.categoryCorrect.includes(this.category - 1) ? `#C${this.category}BG` : null
            let catComplete = this.categoryCorrect.includes(this.category - 1)
            console.table([this.categoryCorrect, this.category, this.categoryCorrect.includes(this.category - 1)])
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
                        alignOrigin: [0.5, .75],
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
                .to([`#D${this.category} path:not(.bg)`,`#D${this.category} polygon:not(.bg)`, `#D${this.category} rect:not(.bg)`], {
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
            let isCorrect = this.correct.includes(this.question)
            let active = isCorrect  ? `#MT${this.question}` : `#MF${this.question}`
            let remove = isCorrect  ? `#MF${this.question}` : `#MT${this.question}`
            // isCorrect ? setTimeout(() => { this.$store.dispatch("audio/handleAudio", { mode: "play", audioId: "square_right" }) }, 2000) :
            //       setTimeout(() => { this.$store.dispatch("audio/handleAudio", { mode: "play", audioId: "square_wrong" }) }, 2000)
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
