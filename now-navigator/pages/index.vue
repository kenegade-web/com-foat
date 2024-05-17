<template lang='pug'>
.main-screen
    section
        ModulesIntro(v-if='view === "intro"')
        ModulesOutro(v-if='view === "outro"')
        span.flex.flex-col(v-if='view !== "outro"' :class="{'shrink': this.trans === false}")
            p.text-4xl.mb-6 Let's pick a customer.
            button.primary(@click="handleView") Spin it
    section(v-if='view === "game"')
        ModulesQuestion(v-if='charactersSet')
        ModulesCharacters
    ModulesBackground
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'character', 'animate']) },
    mounted() {
        this.$store.commit('setCharacters')
        this.$nextTick(() =>{this.charactersSet = true})
    },
    data(){
        return {
            charactersSet: false,
            trans: false
        }
    },
    methods: {
        handleView() {
            this.$store.commit('handleView')
        },
    },
    watch: {
        view(val) {
            if (val === 'trans') {
                this.trans = true
                // this.$nextTick(() => {
                //     setTimeout(() => {
                //         this.$store.commit('handleTimer')
                //     }, 500);
                // })
            } else {
                this.trans = false
            }
        },
        animate(val) {
            if (val === 'questionTransIn') {
                this.$nextTick(() => {
                    this.questionTransIn()
                })
            }
            if (val === 'charactersIn') {
                this.$nextTick(() => {
                    this.charactersIn()
                })
            }
            if (val === 'charactersOut') {
                this.$nextTick(() => {
                    this.charactersOut()
                })
            }
            if (val === 'introTrans') {
                this.$nextTick(() => {
                    this.introTrans()
                })
            }
            if (val === 'backgroundLeft') {
                this.$nextTick(() => {
                    this.backgroundLeft()
                })
            }
            if (val === 'spinLeft') {
                this.$nextTick(() => {
                    this.charactersLeft()
                    this.backgroundRight()
                })
            }
            if (val === 'spinRight') {
                this.$nextTick(() => {
                    this.charactersRight()
                    this.backgroundLeft()
                })
            }
            if (val === 'backgroundRight') {
                this.$nextTick(() => {
                    this.backgroundRight()
                })
            }
            if (val === 'endButton') {
                this.$nextTick(() => {
                    this.endButtonFade()
                })
            }
            if (val === 'restart') {
                this.$nextTick(() => {
                    this.newGame()
                })
            }
            setTimeout(() => this.$store.commit('handleAnimate', ''), 1000)
        }
    }
}
</script>

<style lang='sass' scoped>
.main-screen
    @include flex-center-absolute
    // @include x-font
    background: url('~/static/img/now_park_bg_2.jpg')
    background-size: cover
    overflow: hidden
    color: $spin-black
    section
        @include flex-center-absolute
        flex-direction: column
        span
            @include overlay-box
            @include box-shadow
            z-index: 10000
            transition: all 1s
            &.shrink
                transform: scale(0)
            p
                color: $now-lightgreen
        button
            color: white
            border-width: 1.5px
            &:hover
                background: white
                color: $now-lightgreen
        // &.right
        //     width: 60%
        //     left: 40%
        // &.left
        //     width: 50%
        //     left: 0
        //     // background-color: $spin-match
        //     background: linear-gradient(45deg, #160062, #160266)
        //     overflow: visible
        //     &.no-bg
        //       background: none !important
    footer
        min-height: 50px

// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
//     .main-screen
//         height: 100.25%
//         width: 100.25%
//         flex-flow: row
//         overflow-y: visible
//         section
//             &.right
//                 width: 100%
//                 height: 55vh
//                 left: 0
//                 top: 40vh
//             &.left
//                 width: 100%
//                 height: 60vh
//                 left: 0
//                 top: 0vh
// @media (max-height: 700px) and (orientation: landscape)
//     .main-screen
//             height: 100%
//             overflow-y: visible
//             section
//                 &.right
//                     width: 50%
//                     left: 50%
//                 &.left
//                     width: 60%
//                     left: 0
// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
//     .main-screen
//         height: 100.25%
//         section
//             &.right
//                 width: 50%
//                 left: 50%
//             &.left
//                 width: 60%
//                 left: 0

</style>
