<template lang='pug'>
.game-module(:class='{freeze}')
    include ../assets/pug/index
    Room1(v-if='modal && room === 1')
    Room2(v-if='modal && room === 2')
    .game-board(v-if='room === 1' :class='{intro: !intro, outro: outro }')
        .over(v-if='complete[6]' :style='boardSize')
        +room1
    .game-board(v-if='room === 2 && !isOffice' :class='{intro: !intro, outro: outro }')
        +room2
    .game-board(v-if='room === 2 && isOffice' :class='{intro: !intro, outro: outro }')
        +room3
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ items: 'modalData' }), ...mapState(['room', 'modal', 'intro', 'outro', 'dock', 'complete', 'boardSize', 'isOffice', 'freeze']) },
    mounted() {
        this.getSize()
        this.handleClicks(this.items)
        //
        this.enableRoom2()
    },
    watch: {
        room(val) {
            if (val === 2) {
                this.$nextTick(() => {
                    this.handleClicks(this.items)
                })
            }
        },
        isOffice(val) {
            if (val) {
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
        },
        handleClicks(val) {

            val.forEach((item, id) => {
                document.querySelector(`#${item}`).addEventListener('click', () => {
                    console.log(id + 1)
                    console.log(item)
                    this.room === 2 && this.isOffice
                        ? this.$store.commit('handleCurrent', id + 8)
                        : this.$store.commit('handleCurrent', id + 1)


                    if (this.room === 1) {
                        // add phone game
                        if (id + 1 === 4 && this.complete[1]) {
                            setTimeout(() => {
                                let num = document.querySelectorAll('#num')
                                console.log(num)
                                num.forEach((el) => {
                                    el.addEventListener('click', (e) => {
                                        e.currentTarget.classList.contains('num5') ? (
                                            e.currentTarget.classList.add('right'),
                                            this.$store.commit('handlePhone'),
                                            this.$store.commit('handleComplete', 'correct')
                                        ) : (
                                            setTimeout(() => {
                                                this.$store.commit('handlePhone', 'wrong')
                                            }, 1500),
                                            e.currentTarget.classList.add('wrong')
                                        )
                                        setTimeout(() => {
                                            el.classList.remove('wrong')
                                        }, 1500)
                                    })

                                })

                            }, 1500)
                        }
                        // add pick game
                        if (id + 1 === 3 && this.complete[7]) {
                            setTimeout(() => {
                                let picks = document.querySelectorAll('#pick')
                                picks.forEach((pick) => {
                                    pick.addEventListener('click', (e) => {
                                        e.currentTarget.classList.toggle('active')
                                        this.$store.commit('handlePick', e)
                                    })
                                })
                            }, 1500)
                        }
                    }
                    if (this.room === 2) {
                        // add kiosk game
                        if (id + 1 === 1) {
                            setTimeout(() => {
                                let picks = document.querySelectorAll('#pick')
                                picks.forEach((pick) => {
                                    pick.addEventListener('click', (e) => {
                                        e.currentTarget.classList.toggle('active')
                                        this.$store.commit('handleKiosk', e)
                                    })
                                })
                            }, 1500)
                        }
                    }
                })
            })
        },
        enableRoom2() {
            const logo = document.querySelector('.logo')
            logo.addEventListener('click', (e) => {
                if (e.shiftKey === true) {
                    console.log('enabled')
                    let btns = document.querySelectorAll('button')
                    btns.forEach((el) => el.classList.remove('disabled'))
                }
            })
        }
    }
}
</script>

<style lang='sass' scoped>
.game-module
    @include flex-center-fill
    z-index: 1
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
    #board
        position: absolute
        overflow: visible
        width: 80%
        max-width: 1020px
        max-height: 690px
        z-index: 1
        #border 
            stroke: $cb-black
            stroke-width: 12px
            filter: blur(16px)
</style>
