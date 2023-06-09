<template lang='pug'>
.game-module
    include ../../assets/pug/index
    ModulesModal(v-if='modal')
    .game-board(:class='{intro: !intro }')
        .over(v-if='complete[6]' :style='boardSize')
        +board
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view', 'modal', 'intro', 'dock', 'complete', 'boardSize']) },
    mounted() {
        // this.$store.commit('timerFirstGo')
        this.getSize()
        this.handleClicks()
    },
    watch: {
    },
    methods: {
        getSize() {
            const box = document.querySelector('.game-module #board #image')
            let init = box.getBoundingClientRect()
            this.$store.commit('setBoardSize', [init.width, init.height])
            window.addEventListener('resize', () => {
                let size = box.getBoundingClientRect()
                this.$store.commit('setBoardSize', [size.width, size.height])
            })
        },
        handleClicks() {
            const items = ['smartboard', 'computer', 'fax', 'phone', 'keyboard', 'light', 'printer', 'trash', 'postit', 'poster']
            items.forEach((item, id) => {
                document.querySelector(`#${item}`).addEventListener('click', () => {
                    this.$store.commit('handleCurrent', id + 1)
                    // add phone click
                    if (id + 1 === 4 && this.complete[1]) {
                        setTimeout(() => {
                            let num = document.querySelector('#num5')
                            num.addEventListener('click', () => {
                                this.$store.commit('handleComplete', 'correct')
                                this.$store.commit('handleModal')
                            })
                        }, 1500);

                    }
                })


            })
        }
    }
}
</script>

<style lang='sass' scoped>
.game-module
    @include flex-center-fill
    min-height: 575px !important
    z-index: 1
    .game-board
        @include flex-center
        justify-content: flex-start
        position: relative
        width: calc(100% - 50px)
        height: calc(100% - 50px)
        filter: blur(6px) saturate(0.5)
        transition: filter 1.5s ease
        opacity: 0
        &.intro
            filter: none
            opacity: 1
        .over
            margin: 0 auto
            background-image: url('~static/img/bg-room-1-over.png')
            z-index: 2
            pointer-events: none
            background-size: cover
    #board
        position: absolute
        overflow: visible
        max-width: 80%
        margin: 0 10%
        z-index: 1
        #border 
            stroke: $cb-black
            stroke-width: 12px
            filter: blur(16px)
</style>
