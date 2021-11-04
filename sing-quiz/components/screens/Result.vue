<template lang='pug'>
.result-screen
    header
    section
        p result works!
    footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState([]) },
}
</script>

<style lang='sass' scoped>
.result-screen
    header
        height: 435px
        h1
            font-size: 2.75rem
            line-height: 1
            padding: 0 2rem
            font-weight: 700
            margin: 3rem 0
            height: 100px
        .hero
            margin: 0 auto 0 auto
            width: 650px
    section
        width: 100%
        padding-top: 100px
        background-image: url(/img/bg-fade.png)
        background-size: contain
        background-repeat: no-repeat
        background-position: top
        button
            width: 90%
            height: 120px
            font-size: 1.9rem
            padding: 1rem 0.5rem
            margin: 0 0 3rem 0
            &.selected
                animation: selected 1s
        h1
            font-size: 3.5rem
            padding: 0 1rem
            font-weight: 700
            margin-top: 2rem
        p
            font-family: open-sans, sans-serif
            font-size: 2rem
            padding: 2rem 4rem
            min-height: 350px
    footer
        width: 100%
        height: 300px
</style>