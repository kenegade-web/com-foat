<template lang="pug">
include ../assets/pug/index
.intro-module(:class='[`intro-${intro}`, `room-${room}`]' :style='modalSize')
    header(v-if="!logo" :class='{form}')
        span(@click='handleExit')
            h3 Comcast Business
            h2.mt-2 <strong>Solutions Explorer:</strong> Urgent Health
        .lb-link(v-if='intro' @click='goLeader' v-html='"View Leaderboard"')
    section(v-if="logo")
       +glass
       +logo
        //- p(v-if='intro === 3' v-html='data.intro.copy')
    section.fade-leave-active(v-else :class="{'fade-enter': !showText}")
        ModulesFormWrap(v-if='form')
        p(v-if='intro === 1 && !form' v-html='data.select1.copy')
        span.text-center(v-if='intro === 2')
            h2.font-bold.text-2xl.mt-4(v-html='data.select2.title')
            p.px-5(class="w-11/12 mx-auto" v-html='data.select2.copy')
            p.mt-3.text-base.italic(v-html='data.select2.hint')
        //- p(v-if='intro === 3' v-html='data.intro.copy')
    footer(v-if='!form')
        p(v-if='intro === 2' v-html='data.select2.copy2')
        //- p(v-if='intro === 3' v-html='data.intro.copy2')
        .buttons.mt-5(v-if="logo")
            button.secondary(@click='killLogo') Start
        .buttons.mt-3(v-else)
            button.secondary(v-if='intro === 1' @click='goForm(1)' v-html='data.select1.button')
            button.secondary(v-if='intro === 2' @click='handleNext(1)' v-html='data.select2.button')
</template>

<script>
import { mapState, mapGetters } from "vuex"
export default {
    computed: {
        ...mapGetters({ data: "introData" }),
        ...mapState(["intro", "modalSize", "form", "room", "roomWin", "logo"]),
    },
    // mounted() {
    //     this.$store.commit("preloadImages", [
    //         "bg-room-1-backdrop-2.jpg",
    //         "bg-room-2-backdrop-a.jpg",
    //     ])
    // },
    data() {
        return {
            showText: false,
        }
    },
    watch: {
        logo(val) {
            val === 0 ? setTimeout(() => {
                this.showText = true
            }, 500) : this.showText = false
        },
        intro(val) {
            if (val === 3 && this.room === 1) {
                this.$store.commit("preloadImages", [
                    "bg-room-1.jpg",
                    "task-1-1-image.jpg",
                    // "task-1-2-image.jpg",
                    "task-1-3-game.jpg",
                    "task-1-4-image.jpg",
                    "task-1-5b-image.jpg",
                    "task-1-6-image.jpg",
                    "task-1-7-image.jpg",
                    "task-1-8-image.jpg",
                    "task-1-9-image.jpg",
                    "task-1-9b-image.jpg",
                    "task-1-9c-image.jpg",
                    "task-1-10-image.jpg",
                    "task-1-2b-image.jpg",
                    "task-1-5-image.jpg",
                    "task-1-6b-image.jpg",
                    "task-1-9b-image.jpg",
                    "task-1-9c-image.jpg",
                    "task-1-3-game.jpg",
                ])
            }
            if (val === 3 && this.room === 2) {
                this.$store.commit("preloadImages", [
                    "bg-room-2.jpg",
                    "bg-room-3.jpg",
                    "task-2-1-image.jpg",
                    "task-2-2-image.jpg",
                    "task-2-3-image.jpg",
                    "task-2-4a-image.jpg",
                    // "task-2-4b-image.png",
                    "task-2-5-game.jpg",
                    "task-2-6-image.jpg",
                    "task-2-7-image.jpg",
                    "task-2-8-image.jpg",
                    // "task-2-9-image.jpg",
                    "task-2-10a-image.jpg",
                    "task-2-10b-image.jpg",
                    "task-2-10d-image.jpg",
                    "task-2-11-image.jpg",
                ])
            }
        },
    },
    methods: {
        handleNext(val) {
            this.intro === 2 && val && this.$store.commit("handleView")
            // this.intro < 3
            //     ? this.$store.commit("handleIntro")
            //     : this.$store.commit("handleView")
        },
        handleExit() {
            this.$store.commit("handleExit")
        },
        goForm(val) {
            this.$store.dispatch("setPlayersAndForm", val)
        },
        goLeader() {
            this.$store.dispatch("openLeaderboard")
        },
        killLogo() {
            this.$store.commit("handleAnimate", 'logoOut')
        },
    },
}
</script>

<style lang="sass" scoped>
.intro-module
    @include flex-center-absolute
    width: 86% !important
    max-width: 1200px
    flex-flow: column wrap
    padding: 0 2.5%
    border-radius: 1rem
    background: radial-gradient(ellipse, rgb(85, 138, 246) 27%, rgb(25, 42, 168) 66%, #192f61 100%)
    // background: url('~static/img/spooky/frame.png') transparentize($cb-primary, 0.01 ) no-repeat
    background-size: cover
    border: 2px solid #d6d6d6
    box-shadow: 0 0 30px
    z-index: 110
    max-height: 700px
    header, section, footer
        @include flex-center
        font-family: montserrat, sans-serif
        font-size: 1.3rem
        line-height: 1.2
        height: 33.333%
        width: 100%
        color: $cb-white
        z-index: 110
    header
        flex-flow: column
        align-items: flex-start
        justify-content: flex-start
        padding: 0 2.5%
        height: 15%
        z-index: 115
        h3
            font-family: XReg, sans-serif
            font-size: 2.15rem
            line-height: 1.05
            margin-bottom: -0.15rem
            color: $cb-secondary
        h2, h1
            font-size: 2.15rem
            line-height: 1.05
            font-weight: 700
        h2
            strong
                font-weight: 500
        &.form
          justify-content: flex-start
          margin-top: -3.2rem
          margin-bottom: 2rem
        span
            text-align: left
            margin-top: -1%
            cursor: pointer
            opacity: 1
            transition: opacity 0.35s ease
            &:hover
                opacity: 0.78
        .lb-link
            position: absolute
            right: 7.5%
            height: 10%
            font-size: 0.9rem
            text-decoration: underline
            text-transform: uppercase
            text-underline-offset: 0.25rem
            cursor: pointer
            opacity: 1
            transition: opacity 0.35s ease
            &:hover
                opacity: 0.78
    section
        width: 90%
        flex-flow: column
        justify-content: center
        text-align: left
        font-size: 1.25rem
        line-height: 1.2
        padding: 0 2.5%
        height: 50%
        p
          line-height: 1.625

        #glass
            position: absolute
            scale: .8
            z-index: 100
    footer
        height: 20%
        padding: 0 2.5%
        flex-flow: column
        h3
            width: 97.5%
            font-size: 1.05rem
            font-weight: 500
            padding: 0.55rem 0.25rem
            margin-bottom: 0.25rem
            color: white
            text-align: center
            border: 2px solid
            border-radius: 16px
            box-shadow: 0 0 10px rgb(134 217 243 / 100%)
            text-shadow: 0 0 5px rgb(134 217 243 / 50%)
            strong
                color: white
        p
            font-weight: 600
        .buttons
            @include flex-center
            justify-content: space-between
            width: 100%
            button
                line-height: 1
                max-width: 48%
                &.xl
                    font-size: 1.15rem
                    height: 64px
    &.intro-3
        .buttons
            justify-content: center

    .overlay
        position: fixed
        width: 100%
        height: 100%
        z-index: 99
        cursor: pointer

@media (max-height: 650px)
    .intro-module
        width: 90% !important
        height: 85% !important
        padding-bottom: .5rem
        .br
            display: none
</style>
