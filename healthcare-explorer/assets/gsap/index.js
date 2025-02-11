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
            gsap.set('#glass', {scale: 4, rotation: 360, opacity: 0})
            gsap.set(['#title, #cb', '.buttons'], {scale: .5, opacity: 0, transformOrigin: 'center'})
        },

        // TRIGGER
        playLogo() {
            gsap.set('#glass', {scale: 4, rotation: 360, opacity: 0})
            gsap.set(['#title, #cb', '.buttons'], {scale: .5, opacity: 0, transformOrigin: 'center'})
            const tl = gsap.timeline()
            tl.to(['#title, #cb'], {duration: 2, delay: .5, scale: 1, opacity: 1, ease: 'power2.out'})
            .to('#glass', {duration: 2,  scale:.8, rotation: 0, opacity: 1, ease: 'power2.out'}, '< +0.25')
            .to('.buttons', {duration: 1,  scale:1, rotation: 0, opacity: 1, ease: 'power2.out'}, '> +1.25')
            
        },
        playLogoOut() {
            const tl = gsap.timeline()
            tl.to(['#glass'], {duration: .5, scale: 16, y:"+200", ease: 'power2.in'})
                setTimeout(() => {
                    this.$store.commit('handleLogo')
                }, 500);
            
        },
        playIntro() {
            const tl = gsap.timeline()
            tl.to('.dock-module', {duration: 0.5, y: '-22%', opacity: 1, ease: 'power2.out'})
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
        playExam() {
            console.log('exam in')
            const tl = gsap.timeline()
            tl.set('.game-board', {opacity: 0})
              .to('.game-board', {duration: 0.5, opacity: 1, ease: 'power2.out'}, '> +0.25')
        },
        playClinic() {
            console.log('clinic in')
            const tl = gsap.timeline()
            tl.set('.game-board', {opacity: 0})
              .to('.game-board', {duration: 0.5, opacity: 1, ease: 'power2.out'}, '> +0.25')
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
            gsap.set('.checked img', {opacity: 0}) 
            gsap.set('.checked', {backgroundColor: 'rgba(134, 217, 243, 0)'}) 
            const tl = gsap.timeline({delay: 0.5})
            tl.to('.checked img', {duration: 1, width: '10vw', opacity: 1, ease: 'power2.out'})
              .to('.checked', {duration: 1, opacity: 1, ease: 'power2.out'}, '<')
              .to('.checked img', {duration: 1, width: '5vw', right: 'calc(0% + 25px)', top: 'calc(-50% + 50px)',ease: 'power2'}, '> + 2.5')
              .to('.checked', {duration: 1,  opacity: 1, ease: 'power2'}, '<')
        },
        playCheckLight() {
            gsap.set('.checked img', {opacity: 0}) 
            gsap.set('.checked', {backgroundColor: 'rgba(134, 217, 243, 0)'}) 
            const tl = gsap.timeline({delay: 0.5})
            tl.to('.checked img', {duration: 1, width: '10vw', opacity: 1, ease: 'power2.out'})
              .to('.checked', {duration: 1, backgroundColor: 'rgb(134, 217, 243, 0.4)', opacity: 1, ease: 'power2.out'}, '<')
              .to('.checked img', {duration: 1, width: '5vw', right: 'calc(0% + 25px)', top: 'calc(-50% + 50px)',ease: 'power2'}, '> + 2.5')
              .to('.checked', {duration: 1, backgroundColor: 'rgb(134, 217, 243, 0.3)', opacity: 1, ease: 'power2'}, '<')
              .to('.light-on', {duration: 1, opacity: 1, ease: 'power2.out'}, '<') 
        },
        playWall() {
            console.log('gsap')
            const tl = gsap.timeline({delay: 0.25})
            tl.to('#image.bg-office .bg-on', {duration: 1, opacity: 1, ease: 'power2'})
        }

        // playIntro() {
        //     const tl = gsap.timeline({ delay: 0.5 })
        //     tl.from('#intro', { opacity: 0, duration: 1, ease: "power1.inOut" })
        //       .from('#mtm', { x: -250, scale: 0.9, opacity: 0, duration: 1, ease: "back.inOut" }, '<')
        // },
    }

}
