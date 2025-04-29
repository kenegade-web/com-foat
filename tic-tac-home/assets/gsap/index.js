import gsap from 'gsap'
import motionPath from 'gsap/MotionPathPlugin'
import SplitText from 'gsap/SplitText'
import { mapState } from 'vuex'



let categoryColor = ['#5c57a5', '#2B70B8', '#008656', '#FDB614', '#E45125']


export const animations = {

    mounted() {
        gsap.registerPlugin(motionPath, SplitText)
    },
    computed: {
        ...mapState(['question', 'category', 'categoryCorrect', 'correct', 'incorrect', 'activeSquare']),
    },
    methods: {
        // SETUP
        textReveal() {
          var split = new SplitText("p", {type: "words"});
          gsap.from(split.words, {
            duration: .5,
            x: 100,
            autoAlpha: 0,
            stagger: 0.05,
            ease: "back.inOut",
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
            const tl = gsap.timeline()
            tl
            .from('.game-module', { y: +200, scale: 0.7, opacity: 0, transformOrigin: '50%', duration: 1.5, ease: "back.out" })
            .from('rect[id^="horizon"]', { scale: 0, transformOrigin: '50%', stagger: 0.5, duration: 1.5, ease: "power.inOut" }, '<-.25' )
            .from('rect[id^="vert"]', { scale: 0, transformOrigin: '50%', stagger: 0.5, duration: 1.5, ease: "power.inOut" })
            .from('.open-house', { transformOrigin: '50%', rotation: -45, opacity: .85, scale: .25, duration: .25, stagger: .03, ease: "back.out"} ,'>2.3')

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
            // const xSquare = this.activeSquare.querySelector('.XSquare')
            // const oSquare = this.activeSquare.querySelector('.OSquare')
            // const xCorrect =this.correct.includes(this.question) 
            // const active = this.gamepiece == "X" ? `#${this.activeSquare.id}>.XSquare` : `#${this.activeSquare.id}>.OSquare`
            // const animationDelay = this.gamepiece == "X" ? 2 : 0
            // console.log(active)
            // gsap.set('#'+this.activeSquare.id, {
            //     scale: 0,
            //     transformOrigin: '50%'
            // })
            
            // const tl = gsap.timeline()
           gsap.fromTo('#'+this.activeSquare.id, {
                scale: 0,
                transformOrigin: '50%'
            },{
                delay:.25,
                duration: .5,
                scale: 1,
                ease: 'back.out'
            })

        }
    }

}
