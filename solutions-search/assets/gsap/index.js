import gsap from 'gsap'
import { mapState } from 'vuex'

export const animations = {

    mounted() {
        this.setBoard()
    },

    computed: {
        ...mapState([]),
    },

    methods: {
        // SETUP
        setBoard() {
            console.log(`GSAP V${gsap.version}`)
        },

        // TRIGGER
        playIntro() {
            const tl = gsap.timeline({ delay: 0.5 })
            tl
                .from('#intro', { opacity: 0, duration: 1, ease: "power1.inOut" })
                .from('#mtm', { x: -250, scale: 0.9, opacity: 0, duration: 1, ease: "back.inOut" }, '<')
        },
    }

}
