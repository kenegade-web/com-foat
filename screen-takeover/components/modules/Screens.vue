<template lang="pug">
.screens-module
    include ../../assets/pug/index
    template(v-for='(num, i) in order')
        .view(:class='`view${num}`')
            .screen.screen1
                ModulesQuestion(
                    v-if='view === "question" && currentCategory === `category-${num}`'
                )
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
        ...mapState(['view', 'currentCategory']),
        // TODO : FIX ORDER ONLY AFTER SELECT NOT WHEN CAT CHANGE
        order() {
            return this.currentCategory === 'category-1'
                ? this.order1
                : this.currentCategory === 'category-2'
                ? this.order2
                : this.currentCategory === 'category-3'
                ? this.order3
                : this.currentCategory === 'category-4'
                ? this.order4
                : this.order1
        },
    },
    mounted() {
        this.$store.commit('handleOrder', this.order)
    },
    data() {
        return {
            order1: [1, 2, 3, 4, 5, 6],
            order2: [2, 3, 4, 1, 5, 6],
            order3: [3, 4, 1, 2, 5, 6],
            order4: [4, 1, 2, 3, 5, 6],
        }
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
    fill: transparentize($st-black, 0.5)
    stroke: white
    stroke-width: 12px
  .glow
    filter: url(#blur)
</style>
