import gsap from 'gsap'
import { mapState } from 'vuex'

export const animations = {

    mounted() {
        this.setIntro()
    },

    computed: {
        ...mapState([]),
    },

    methods: {
        // SETUP
        setBoard() {
            console.log(`GSAP V${gsap.version}`)
        },

        setIntro() {
            console.log('set')
            gsap.set('.dock-module', {y: '100%', opacity: 0})
        },

        // TRIGGER
        playIntro() {
            const tl = gsap.timeline()
            tl.to('.dock-module', {duration: 0.5, y: '-20%', opacity: 1, ease: 'power2.out'})
            .to('.game-board', {duration: 0.5, opacity: 1, ease: 'power2.out'}, '<')
        },
        playModal() {
            const tl = gsap.timeline()
            tl.to('.modal-module', {delay: 0.25, duration: 0.75, opacity: 1})
        },
        playOutro() {
            const tl = gsap.timeline()
            tl.to('.dock-module', {duration: 0.5, y: '100%', opacity: 0, ease: 'power2.out'})
              .to('.game-board', {duration: 0.5, opacity: 0, ease: 'power2.out'}, '<')
        },
        playOffice() {
            console.log('office in')
            const tl = gsap.timeline()
            tl.set('.game-board', {opacity: 0})
              .to('.game-board', {duration: 0.5, opacity: 1, ease: 'power2.out'}, '> +0.25')
        },
        playOfficeOut() {
            console.log('office out')
            const tl = gsap.timeline()
            tl.to('.game-board.office', {duration: 0, opacity: 0, ease: 'power2.out'})
              .to('.game-board', {duration: 0.5, opacity: 1, ease: 'power2.out'})
        },
        playCheck() {
            gsap.set('.checked', {scale: 1.5, opacity: 0}) 
            const tl = gsap.timeline({delay: 0.5})
            tl.to('.checked', {duration: 1, scale: 1, opacity: 1, ease: 'power2.out'}) 
        },
        playCheckLight() {
            gsap.set('.checked', {scale: 1.5, opacity: 0}) 
            const tl = gsap.timeline({delay: 0.5})
            tl.to('.checked', {duration: 1, scale: 1, opacity: 1, ease: 'power2.out'}) 
              .to('.light-on', {duration: 1, opacity: 1, ease: 'power2.out'}, '<') 
        }

        // playIntro() {
        //     const tl = gsap.timeline({ delay: 0.5 })
        //     tl.from('#intro', { opacity: 0, duration: 1, ease: "power1.inOut" })
        //       .from('#mtm', { x: -250, scale: 0.9, opacity: 0, duration: 1, ease: "back.inOut" }, '<')
        // },
    }

}
