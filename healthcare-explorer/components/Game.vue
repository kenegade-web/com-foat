<template lang='pug'>
.game-module(:class='{freeze}')
    include ../assets/pug/index
    ModalRoom1(v-if='modal && room === 1 && !complete[5]')
    ModalRoom2(v-if='modal && room === 2')
    ModalRoom3(v-if='modal && room === 3')
    ModalRoom1End(v-if='modal && room === 1 && complete[5]')
    .game-board(v-if='room === 1 && complete[5]' :class='{intro: !intro, outro: outro}' :key='1')
        //- +room1
        .over(v-if='complete[6]' :style='boardSize')
        +room1Alt
    .game-board(v-if='room === 1 && !complete[5]'  :class='{intro: !intro, outro: outro}' :key='1')
        //- +room1
        +room1
    .game-board(v-if='room === 2' :class='{intro: !intro, outro: outro}' :key='2')
        +room2Alt
    .game-board(v-if='room === 3' :class='{intro: !intro, outro: outro}' :key='3')
        +room3
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ items: 'modalData' }), ...mapState(['modalSize', 'room', 'modal', 'intro', 'outro', 'dock', 'complete', 'boardSize', 'freeze', 'isRestart']) },
    mounted() {
        this.getSize()
        this.handleClicks(this.items)
    },
    watch: {
        room(val) {
            if (val === 2 || val === 3) {
                this.$nextTick(() => {
                    this.handleClicks(this.items)
                })
            } else if(val === 1 && this.complete[5]){
                this.$nextTick(() => {
                    this.handleClicks(this.items)
                })
            }
        },
        intro(val) {
            console.log('introval:' +val)
            if (val === 0 && this.room === 1) {
                this.$nextTick(() => {
                    this.handleClicks(this.items)
                })
            }
        }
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

            console.log(`${this.modalSize.width} ${this.modalSize.height}`)
        },
        handleClicks(val) {
            // fix clicks 
            if (this.isRestart) {
                console.log('clear clicks')
                val.forEach((item) => {
                    let el = document.querySelector(`#${item}`)
                    el.replaceWith(el.cloneNode(true))
                })
                this.$store.commit('handleIsRestart')
            }

            val.forEach((item, id) => {
                console.log('set clicks')
                document.querySelector(`#${item}`).addEventListener('click', () => {
                    console.log(id + 1)
                    console.log(item)
                    this.$store.commit('handleCurrent', id + 1)
                })
            })
        },
        enableCheats() {
            const logo = document.querySelector('.logo')
            logo.addEventListener('click', (e) => {
                if (e.shiftKey === true) {
                    console.log('enabled')
                    let btns = document.querySelectorAll('button')
                    btns.forEach((el) => el.classList.remove('disabled'))
                }
            })

            const timer = document.querySelector('.timer')
            timer.addEventListener('click', (e) => {
                if (e.shiftKey === true) {
                    this.$store.commit('pauseTimer')
                }
            })
        }
    }
}
</script>

<style lang='sass' scoped>
.game-module
    @include flex-center-fill
    z-index: 20
    .game-board
        @include flex-center
        position: relative
        width: calc(100%)
        height: calc(100%)
        filter: blur(6px) saturate(0.5)
        transition: filter 1.5s ease
        opacity: 0
        &.intro
            filter: none
            opacity: 1
        &.intro.outro
            filter: blur(6px) saturate(0.5)
            opacity: 0
        .over
            margin: 0 auto
            background-image: url('~static/img/bg-room-1-over.png')
            z-index: 2
            pointer-events: none
            background-size: cover
    #board
        position: absolute
        overflow: visible
        width: 97%
        max-width: 1200px
        max-height: 750px
        #border
            stroke: $cb-black
            stroke-width: 12px
            filter: blur(16px)
    .exit-icon
        position: fixed
        top: 1vw
        left: 1vw
        z-index: 100
        rotate: 180deg
        background: color.scale($cb-primary, $alpha: -70%)
        border-radius: 8px
        cursor: pointer
        opacity: 1
        transition: opacity 0.35s ease
        &:hover
            opacity: 0.78
        path
            fill: $cb-white
</style>
