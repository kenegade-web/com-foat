<template lang="pug">
.screens-module
    include ../../assets/pug/index
    template(v-for='(num, i) in order')
        .view(:class='[`view${num}`, currentScreen(num)]')
            .screen.screen1
                ModulesQuestion(v-if='view === "question" && currentCategory === `category-${num}`')
                svg(viewBox='0 0 1600 900')
                    path.path.path1(d=path)
                    path.path.path2(d=path)
            .screen.screen2
                svg(viewBox='0 0 1600 900')
                    path.path.path1(d=path)
                    path.path.path2(d=path)
            .screen.screen3
                svg(viewBox='0 0 1600 900')
                    path.path.path1(d=path)
                    path.path.path2(d=path)
</template>

<script>
import { mapState } from 'vuex'
import { animations } from '@/assets/js'
export default {
    mixins: [animations],
    computed: {
        ...mapState(['view', 'order', 'currentCategory']),
    },
    methods: {
        currentScreen(val) {
            return {
                current: +this.currentCategory.slice(-1) === val
            }
        },
    },
}
</script>

<style lang="sass" scoped>
.screens-module
    .view
        width: 100%
        display: flex
        align-items: center
        justify-content: center
    .screen
        width: 100vh
        max-width: 900px
        position: absolute
        z-index: 101
        @media (max-width: 700px)
            width: 80vw
    .screen1
        display: flex
        justify-content: center
        align-items: center
    .path
        fill: transparentize($st-dark, 0.84)
        stroke: white
        stroke-width: 12px
    .glow
        filter: url(#blur)
.question .current .screen1 .path
    fill: transparentize($st-dark, 0.74)

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .screens-module
        margin-top: -6vh
        .screen
            width: 220vw
            max-width: 220vw !important
    .question
        .screens-module 
            .view:not(.current)
                .screen
                    opacity: 0 !important
    .start
        .screens-module 
            .view:not(.view1)
                .screen
                    opacity: 0 !important
</style>
