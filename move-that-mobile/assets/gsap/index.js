import gsap from 'gsap'
import motionPath from 'gsap/MotionPathPlugin'
import { mapState } from 'vuex'

const spaces = {
    s0: 1, s1: 0.9000, s2: 0.8560, s3: 0.8120,
    s4: 0.7230, s5: 0.6790, s6: 0.6350,
    s7: 0.5440, s8: 0.5000, s9: 0.4560,
    s10: 0.3665, s11: 0.3225, s12: 0.2785,
    s13: 0.1875, s14: 0.1435, s15: 0.0995
}

export const animations = {

    mounted() {
        gsap.registerPlugin(motionPath)
        this.setBoard()
    },
    computed: {
        ...mapState(['question', 'category']),
    },
    methods: {
// SETUP
        setBoard() {
        // set game piece
        gsap.set('#device', {
                motionPath:{
                    path: "#motion-path",
                    align: "#motion-path",
                    alignOrigin: [0.5, 0.8],
                    end: 1,
                }
            })
        // gsap.set('g[id^="D"]', {
        //         scale: 0,
        //         transformOrigin: '50%',
        //     })
        // hide marks
        gsap.set('path[id^="MF"], path[id^="MT"]', {opacity: 0})
        gsap.set('path[id^="CT"]', {x: '-15px'})

        // this.playBoard()

        },

// TRIGGER
        playBoard() {
            const tl = gsap.timeline()
            tl
            .from('g[id^="D"]', {scale: 0, opacity: 0, transformOrigin: '50%', stagger: 0.25, duration: 2, ease: "elastic.inOut"})
            .from('#device', {x: -100, scale: 0.9, opacity: 0, transformOrigin: '50%', duration: 1.5, ease: "elastic.out"}, '>-0.65')
            .add(() => this.moveSpace(), '>')
 
        },
        
        moveSpace() {
            let start = spaces[`s${this.question - 1}`]
            let stop = spaces[`s${this.question}`]
            const tl = gsap.timeline()
            tl
              .to("#device", {
                duration: 1,
                delay: 0.5,
                ease: "power1.inOut",
                motionPath:{
                path: "#motion-path",
                align: "#motion-path",
                autoRotate: false,
                alignOrigin: [0.5, 0.8],
                start: start,
                end: stop,
                }
              })
              .to(`#Q${this.question}, #MQ${this.question}, #CT${this.question}`, {
                duration: 1,
                fill: '#5c57a5',
                ease: "power1.inOut"
              }, '> -0.75')
              .to(`#Q${this.question}BG`, {
                duration: 1,
                fill: '#faf8ff',
                ease: "power1.inOut"
              }, '<')
              .add(() => this.$store.commit('handleView'), '> +0.5')
        }
    }

} 