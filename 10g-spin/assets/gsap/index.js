import gsap from 'gsap'
import { mapState } from 'vuex'

export const animations = {

    mounted() {
        this.setExample()
    },
    computed: {
        ...mapState(['question', 'correct', 'incorrect']),
    },
    methods: {
        setExample() {
            console.log(`GSAP V${gsap.version}`)
        },

        playExample() {
            const tl = gsap.timeline()
            tl.to([''], {})
        }
    }

}