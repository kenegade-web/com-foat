<template lang='pug'>
.map-mini
    include ../../assets/pug/index
    template(v-if='!mapIntro')
        button.secondary(@click='handleIntro') View Network
        img(:src='`img/${data[current].image}`')
    template(v-else)
        .result(v-if='wonMap' v-html='data[current].response')
        .overlay
            .detail(v-if='mapDetail' v-html='data[current].game.options[mapSelect]' @click='handleDetail')
        +mapGame
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'taskData' }), ...mapState(['current', 'mapIntro', 'mapRight', 'mapSelect', 'mapDetail', 'wonMap']),
    },
    mounted() {
        this.handleClick()
    },
    watch: {
        mapIntro(val) {
            this.$nextTick(() => {
                val === true && this.handleClick()
            })
        }
    },
    methods: {
        handleIntro() {
            this.$store.commit('setMapIntro')
        },
        handleDetail(val) {
            const all = [0, 1, 2, 3, 4]
            this.$store.commit('handleMapDetail')
            val === 'freeze'
                ? this.$el.querySelectorAll('#map-game #areas g').forEach((g) => (
                    g.style.pointerEvents = 'none'
                ))
                : (this.$el.querySelectorAll('#map-game #areas g').forEach((g) => (
                    g.style.pointerEvents = 'auto'
                )),
                    all.every(el => this.mapRight.includes(el)) && this.mapRight.length === 5 && (
                        this.$store.commit('setMap'),
                        this.$store.commit('handleComplete', 'correct')
                    )
                )
        },
        handleClick() {
            const all = this.$el.querySelectorAll('#map-game #areas g')
            const g1 = this.$el.querySelectorAll('#map-game #areas g[data-pick="1"]')
            const g2 = this.$el.querySelectorAll('#map-game #areas g[data-pick="2"]')
            all.forEach((item) => {
                console.log(item.id)
                item.addEventListener('click', (e) => {
                    if (!this.mapDetail) {
                        e.currentTarget.dataset.pick === "1"
                            ? g1.forEach((g) => g.classList.add('active'))
                            : e.currentTarget.dataset.pick === "2"
                                ? g2.forEach((g) => g.classList.add('active'))
                                : e.currentTarget.classList.add('active')

                        this.$store.commit('handleMap', e)
                        this.handleDetail('freeze')
                    }

                })
            })

        }
    },
}
</script>

<style lang='sass' scoped>
.map-mini
    position: relative
    width: 100%
    margin-top: -33px
    img
        margin-top: 25px
    .overlay
        @include flex-center-fill
        position: absolute
        pointer-events: none
        z-index: 3
    .detail
        @include flex-center-absolute
        flex-direction: column
        background: white
        color: $cb-primary
        outline: 8px solid $cb-primary
        top: 33%
        width: 100%
        height: 33%
        padding: 1rem 5rem
        font-size: 1.25rem
        line-height: 1.3
        font-weight: 500
        pointer-events: all
        z-index: 4
        &:before
            content: url(~/static/img/icon-close-invert.svg)
            position: absolute
            width: 38px
            top: 1px
            right: 0px
            cursor: pointer
    .result
        @include flex-center
        flex-flow: column
        width: 100%
        height: 100%
        font-size: 1.5rem
        padding: 0.5rem 1.5rem
        font-weight: 600
        color: $cb-primary
        background: $cb-white
    button
        position: absolute
        left: calc(50% - 162.5px)
        bottom: 40px
        border-color: $cb-primary
    #map-game
        padding: 1.5rem
</style>
