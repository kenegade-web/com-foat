<template lang='pug'>
.office-mini 
    include ../../assets/pug/index
    //- template(v-if='wonOffice')
    //-     .result(v-html='data[current].response')
    template(v-if='metaGameOpen')
        .meta
            .question(v-html='data[current].game.copy')
            #pick.tile(v-for='item, i in data[current].game.options' v-html='item' :data-pick='i + 1' ref='tile' @click='handleClick')
</template>
    
<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'taskData' }), ...mapState(['current', 'metaGameOpen', 'wonOffice']),
    },
    mounted() {
        this.handleItemClick()
        this.$store.commit('preloadImages',
            ['bg-room-3-backdrop.jpg'])
        if (this.modal && this.current === 8) {
            const options = {
                id: 859874172,
                responsive: true,
                autoplay: true,
                width: 'auto'
            }
            const bg = document.querySelector('.video')
            const player = new Vimeo.Player(bg, options)
            player.setVolume('0.4')
            player.getVideoId().then((id) => console.log(`player: ${id}`))
            player.getVolume().then((vol) => console.log(`volume: ${vol}`))

            player.on('ended', () => this.closeAfterVideo())

        }
    },
    watch: {
        wonOffice(val) {
            this.$store.commit('handleComplete', 'correct')
        }
    },

    methods: {
        handleItemClick() {
            const all = ['cell', 'laptop', 'note', 'tent', 'monitor']

            all.forEach((item, id) => {
                this.$el.querySelector(`#${item}`).addEventListener('click', () => {
                    item === 'monitor' && (
                        this.$store.commit('handleMetaGame')
                    )
                })

            })
        },
        handleClick(e) {
            console.log(e.currentTarget.dataset.pick === '4')
            e.currentTarget.dataset.pick === '4'
                ? (e.currentTarget.classList.add('right'),
                    this.$store.commit('handleComplete', 2),
                    setTimeout(() => {
                        this.$store.commit('handleOffice', 2)
                    }, 650),
                    setTimeout(() => {
                        this.$store.commit('handleMetaGame')
                    }, 1500))
                : e.currentTarget.classList.add('wrong')
            // this.$refs.tile.forEach((item) => {
            //     item.classList.remove('wrong')
            // })
            setTimeout(() => {
                e.target.classList.remove('wrong')
            }, 650)
        }
    },
}
</script>
    
<style lang='sass' scoped>
.office-mini
    width: 100%
    position: relative
    .result
        font-size: 1.5rem
        font-weight: 500
        color: $cb-white
        font-weight: 600
        text-shadow: 0 0 40px rgb(0 0 0 / 70%)
    .meta
        @include flex-center-absolute
        flex-flow: row wrap
        height: 210px
        padding: 1rem
        width: 80%
        top: 30%
        left: 10%
        // background: transparentize(darken($cb-black, 4%), 0.25)
        background: color.scale(color.scale($cb-black, $lightness: -4%), $alpha: -75%)
        .question
            font-weight: 600
            height: 60px
        .tile
            @include flex-center
            justify-content: flex-start
            width: 48%
            height: 46px
            font-size: 1rem
            font-weight: 600
            padding: 1rem
            margin: 0.25% 1%
            background: color.scale($cb-secondary, $lightness: -20%)
            border: $cb-secondary 4px solid
            transition: border-color 0.35s ease
            cursor: pointer
            &:hover, &.active
                border-color: $cb-primary
            &.wrong
                animation: wrong ease-in-out 0.65s 2
            &.right
                animation: right ease-in-out 0.65s 2
    &.c1
        .tile:nth-child(1)
            background: color.scale($x-green, $lightness: -8%)
            border-color: $x-green
            animation: none
    &.c2
        .tile:nth-child(2)
            background: color.scale($x-green, $lightness: -8%)
            border-color: $x-green
            animation: none
    &.c3
        .tile:nth-child(3)
            background: color.scale($x-green, $lightness: -8%)
            border-color: $x-green
            animation: none
    &.c4
        .tile:nth-child(4)
            background: color.scale($x-green, $lightness: -8%)
            border-color: $x-green
            animation: none
    &.c5
        .tile:nth-child(5)
            background: color.scale($x-green, $lightness: -8%)
            border-color: $x-green
            animation: none
@keyframes right
    0%
        background: color.scale($cb-secondary, $lightness: 20%)
        border-color: $cb-secondary

    50%
        background: color.scale($x-green, $lightness: -8%)
        border-color: $x-green

    100%
        background: color.scale($cb-secondary, $lightness: 20%)
        border-color: $cb-secondary
@keyframes wrong
    0%
        background: color.scale($cb-secondary, $lightness: 20%)
        border-color: $cb-secondary

    50%
        // background: darken($x-red, 8%)
        background: color.scale($x-red, $lightness: -8%)
        border-color: $x-red

    100%
        background: color.scale($cb-secondary, $lightness: 20%)
        border-color: $cb-secondary
</style>