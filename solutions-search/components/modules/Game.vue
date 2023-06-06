<template lang='pug'>
.game-module
    include ../../assets/pug/index
    ModulesModal(v-if='modal')
    .game-board
        +board
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view', 'modal', 'dock']) },
    mounted() {
        // this.$store.commit('timerFirstGo')
        this.boardSize()
        this.handleClicks()
    },
    watch: {
    },
    methods: {
        boardSize() {
            const box = document.querySelector('.game-module #board #image')
            let init = box.getBoundingClientRect()
            this.$store.commit('setBoardSize', [init.width, init.height])
            window.addEventListener('resize', () => {
                let size = box.getBoundingClientRect()
                this.$store.commit('setBoardSize', [size.width, size.height])
            })
        },
        handleClicks() {
            const items = ['poster', 'fax', 'light', 'smartboard', 'printer', 'computer', 'keyboard', 'phone', 'trash']
            items.forEach((item) => {
                document.querySelector(`#${item}`).addEventListener('click', () => {
                    this.$store.commit('handleCurrent', item)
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
    .game-board
        @include flex-center
        justify-content: flex-start
        position: relative
        width: calc(100% - 50px)
        height: calc(100% - 50px)
    #board
        position: absolute
        overflow: visible
        max-width: 80%
        margin: 0 10%
        z-index: 0
        #border 
            stroke: $cb-black
            stroke-width: 8px
</style>
