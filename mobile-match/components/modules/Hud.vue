<template lang='pug'>
.hud-module
    .left
        .timer(v-if='view === "game"') timer
    .center
        img.logo(v-if='view === "intro"' src='img/logo.svg')
        h1(v-if='view === "howto"') How to Play
        h1(v-if='view === "game"') Round {{ round }}
    .right
        .meter(v-if='view === "game"') meter
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view', 'round']) }
}
</script>

<style lang='sass' scoped>
.hud-module
    display: flex
    width: 100%
    z-index: 20
    & > *
        display: flex
        justify-content: center
        align-items: center
        & > div
            display: flex
            justify-content: center
            align-items: center
            color: white
            width: 50%
            height: 60px
            background-color: $mm-primary
            border-radius: 24px
    .left
        justify-content: flex-end
        flex: 1
    .center
        flex: 1.5
        h1
            font-size: 4rem
            text-transform: uppercase
            color: $mm-primary
            padding-top: 0.75rem
        img.logo
            width: 470px
            height: auto
    .right
        justify-content: flex-start
        flex: 1
</style>