<template lang="pug">
.screens-module
    include ../../assets/pug/index
    .view.view1
        .screen.screen1
            ModulesQuestion(v-if='view === "question"')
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
    +view('2')
    +view('3')
    +view('4')
    +view('5')
    +view('6')
</template>

<script>
import { mapState } from 'vuex'
import { animations } from '@/assets/js'
export default {
    mixins: [animations],
    mounted() {},
    computed: {
        ...mapState(['view']),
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
  .path
    fill: transparentize($st-black, 0.5)
    stroke: white
    stroke-width: 12px
  .glow
    filter: url(#blur)
</style>
