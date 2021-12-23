<template lang="pug">
.screens-module
    include ../../assets/pug/index
    +view('1')
    +view('2')
    +view('3')
    +view('4')
    +view('5')
    +view('6')
</template>

<script>
import { animations } from '@/assets/js'
export default {
    mixins: [animations],
    mounted() {},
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
    @media (max-width: 700px)
      width: 80vw
  .path
    fill: transparentize($st-black, 0.5)
    stroke: white
    stroke-width: 12px
  .glow
    filter: url(#blur)
</style>
