<template lang='pug'>
.game-module(:class='{freeze}')
    include ../assets/pug/index
    .exit-icon(v-if='intro === 0 && !outro' @click='handleExit')
        +exit
    ModalRoom1(v-if='modal && room === 1')
    ModalRoom2(v-if='modal && room === 2')
    ModalRoom3(v-if='modal && room === 3')
    .game-board(v-if='room === 1' :class='{intro: !intro, outro: outro}' :key='1')
        .over(v-if='complete[6]' :style='boardSize')
        //- +room1
        +room1Alt
    .game-board(v-if='room === 2' :class='{intro: !intro, outro: outro}' :key='2')
        +room2Alt
    .game-board(v-if='room === 3' :class='{intro: !intro, outro: outro}' :key='2')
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
            if (val === 2) {
                this.$nextTick(() => {
                    this.handleClicks(this.items)
                })
            }
        },
        intro(val) {
            if (val === 0 && this.room === 1) {
                this.$nextTick(() => {
                    this.handleClicks(this.items)
                })
            }
        },
        isOffice(val) {
            if (val === true) {
                this.$nextTick(() => {
                    this.handleClicks(this.items)
                })
            }
            if (val === false) {
                this.$nextTick(() => {
                    this.handleClicks(this.items)
                })
            }
        }
    },
    methods: {
        handleRoom() {
            this.$store.commit('setOffice', false)
        },
        handleExit() {
            this.$store.commit('handleExit')
        },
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
                //     this.room === 2 && this.isOffice
                //         ? this.$store.commit('handleCurrent', id + 9)
                //         : this.$store.commit('handleCurrent', id + 1)


                    if (this.room === 1) {
                //         // add phone game
                //         if (id + 1 === 4 && this.complete[1]) {
                //             setTimeout(() => {
                //                 let num = document.querySelectorAll('#num')
                //                 num.forEach((el) => {
                //                     el.addEventListener('click', (e) => {
                //                         e.currentTarget.classList.contains('num5') ? (
                //                             e.currentTarget.classList.add('right'),
                //                             this.$store.commit('handlePhone'),
                //                             this.$store.commit('handleComplete', 'correct')
                //                         ) : (
                //                             setTimeout(() => {
                //                                 this.$store.commit('handlePhone', 'wrong')
                //                             }, 1500),
                //                             e.currentTarget.classList.add('wrong')
                //                         )
                //                         setTimeout(() => {
                //                             el.classList.remove('wrong')
                //                         }, 1500)
                //                     })
                //                 })

                //             }, 1500)
                //         }
                //         // add pick game
                //         if (id + 1 === 3 && this.complete[7]) {
                //             setTimeout(() => {
                //                 let picks = document.querySelectorAll('#pick')
                //                 picks.forEach((pick) => {
                //                     pick.addEventListener('click', (e) => {
                //                         e.currentTarget.classList.toggle('active')
                //                         this.$store.commit('handlePick', e)
                //                     })
                //                 })
                //             }, 1500)
                //         }
                    }
                //     if (this.room === 2) {
                //         // add kiosk game
                //         if (id + 1 === 1) {
                //             setTimeout(() => {
                //                 let picks = document.querySelectorAll('#pick')
                //                 picks.forEach((pick) => {
                //                     pick.addEventListener('click', (e) => {
                //                         e.currentTarget.classList.toggle('active')
                //                         this.$store.commit('handleKiosk', e)
                //                     })
                //                 })
                //             }, 1500)
                //         }
                    // }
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

            // const timer = document.querySelector('.timer')
            // timer.addEventListener('click', (e) => {
            //     if (e.shiftKey === true) {
            //         this.$store.commit('pauseTimer')
            //     }
            // })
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
        width: calc(100% - 50px)
        height: calc(100% - 50px)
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
        &.office
            .cta
                position: relative
                .tally
                    position: absolute
                    right: 20px
                    bottom: 0
                    z-index: 2
                    height: 52px
                    width: 100px
                    display: flex
                    align-items: center
                    justify-content: center
                    padding-top: 0.25rem
                    border-radius: 1.25rem
                    font-family: XBold, sans-serif
                    font-size: 1.6rem
                    font-weight: 600
                    background: $cb-primary
                    color: white
                    &.complete
                        color: $cb-secondary
            button
                position: absolute
                left: 20px
                bottom: 0
                z-index: 2
                max-width: 275px
                font-size: 1.1rem
                // &:before
                //     content: '‹'
    #board
        position: absolute
        overflow: visible
        width: 90%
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
