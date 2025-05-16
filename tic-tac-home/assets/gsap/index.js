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
        ...mapState(['question', 'category', 'categoryCorrect', 'correct', 'incorrect', 'activeSquare', 'gamepiece']),
    },
    methods: {
        // SETUP
        textReveal() {
          var split = new SplitText("p", {type: "words"});
          gsap.from(split.words, {
            duration: .15,
            y: -15,
            autoAlpha: 0,
            stagger: 0.05,
          });
        },

        // TRIGGER
        playTurnChange() {
            const tl = gsap.timeline()
            const indicator = document.querySelector('.turn-indicator')
            if (!indicator) return

            tl
                .to(indicator, { 
                    y: -20, 
                    opacity: 0, 
                    scale: 0.8,
                    duration: 0.3,
                    ease: "back.in"
                })
                .call(() => {
                    this.$store.commit('togglePlayer')
                })
                .set(indicator, {
                    y: 20,
                })
                .to(indicator, {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    ease: "elastic.out(1, 0.5)"
                })
        },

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
                .from('.question-module', { opacity: 0, scale: .3, rotation: -10, duration: .5, ease: "back.out" })
                .add(() => this.textReveal(), '<')
        },
        playStatus() {
            const tl = gsap.timeline({ delay: 0.25 })
            tl
                .from('.status-module', { opacity: 0, scale: .3, rotation: -10, duration: .75, ease: "power1.inOut" })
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
            .from('.game-module', { y: +200, scale: 0.7, opacity: 0, transformOrigin: '50%', duration: 1, ease: "back.out" })
            .from('rect[id^="horizon"]', { scale: 0, transformOrigin: '50%', stagger: 0.5, duration: 1.5, ease: "power.inOut" }, '<-.25' )
                .from('rect[id^="vert"]', { scale: 0, transformOrigin: '50%', stagger: 0.5, duration: 1.5, ease: "power.inOut" })
                .from('.open-house', { transformOrigin: '50%', rotation: -45, opacity: .85, scale: .25, duration: .25, stagger: .03, ease: "back.out"} ,'>2.3')
                .add(() => {this.$store.dispatch('audio/handleAudio', {
            mode: 'play',
            audioId: 'icon_reveal'
            })}, '<')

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
            const squareElement = document.querySelector('#' + this.activeSquare);
            this.$store.dispatch('audio/handleAudio', {mode: 'play', audioId:  'x_reveal'})
            if (squareElement) {
                gsap.fromTo(squareElement, {
                    scale: 0,
                    transformOrigin: '50%'
                }, {
                    delay: .5,
                    duration: .5,
                    scale: 1,
                    ease: 'back.out'
                });
            }
        },
        computerMove() {
            const squareElement = document.querySelector('#' + this.activeSquare);
            
            if (squareElement) {
                gsap.fromTo(squareElement, {
                    scale: 0,
                    transformOrigin: '50%'
                }, {
                    delay: 1,
                    duration: .5,
                    scale: 1,
                    ease: 'back.out'
                });
            }
        }
    }

}
