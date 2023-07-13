<template lang='pug'>
.dock-module
    include ../../assets/pug/index
    ModulesTimer
    .task-list
        template(v-for='(item, i) in tasks')
            .item {{ item }}
                .check(v-if='modal || !modal' :class='{complete: complete[i + 1]}')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters(['tasks']), ...mapState(['dock', 'room', 'current', 'complete', 'modal', 'wonPhone', 'wonPick', 'wonMatch', 'wonKiosk', 'wonMap', 'officeRight', 'clearChecks'])
    },
    watch: {
        // idk / force update
        // hacky hack hack
        // maybe use $el instead of document
        modal(val) {
            this.$store.commit('handleComplete')
            if (val) {
                setTimeout(() => {
                    this.$store.commit('handleComplete')
                }, 500)
            } else {
                this.$store.commit('handleComplete')
            }
            if (this.room === 2) {
                setTimeout(() => {
                    if (this.current === 2 && this.complete[1]) {
                        const check = document.querySelector('.task-list .item:nth-child(1) .check')
                        check.classList.add('complete')
                    }
                    if (this.current === 3 && this.complete[2]) {
                        const check = document.querySelector('.task-list .item:nth-child(2) .check')
                        check.classList.add('complete')
                    }
                }, 500)
            }
        },
        officeRight() {
            if (this.current === 8 && this.complete[5]) {
                const check = document.querySelector('.task-list .item:nth-child(5) .check')
                check.classList.add('complete')
            }
            if (this.current === 9 && this.complete[6]) {
                const check = document.querySelector('.task-list .item:nth-child(6) .check')
                check.classList.add('complete')
            }
        },
        wonPhone() {
            const check = document.querySelector('.task-list .item:nth-child(4) .check')
            check.classList.add('complete')
        },
        wonMatch() {
            const check = document.querySelector('.task-list .item:nth-child(2) .check')
            check.classList.add('complete')
        },
        wonPick() {
            const check = document.querySelector('.task-list .item:nth-child(3) .check')
            check.classList.add('complete')
        },
        wonKiosk() {
            const check = document.querySelector('.task-list .item:nth-child(3) .check')
            check.classList.add('complete')
        },
        wonMap() {
            const check = document.querySelector('.task-list .item:nth-child(4) .check')
            check.classList.add('complete')
        },
        clearChecks() {
            const checks = document.querySelectorAll('.task-list .item .check')
            checks.forEach((el) => el.classList.remove('complete'))
        }
    },
}
</script>

<style lang='sass' scoped>
.dock-module
    @include flex-center-fill
    bottom: 0
    background: $cb-primary
    font-size: 1.65rem
    border-top: 4px solid $cb-black
    box-shadow: 0 -10px 100px rgb(0 0 0 / 20%)
    z-index: 200
    &:before
        content: 'Solutions Tracker'
        @include flex-center
        position: absolute
        color: white
        font-size: 1.2rem
        padding-top: 0.35rem
        width: 19%
        min-width: 250px
        text-transform: uppercase
        background: $cb-secondary
        outline: 4px solid $cb-black
        border-radius: 12px 12px 0 0
        top: -44px
        left: 2px
        height: 40px
    .timer
        @include flex-center
        @include x-font-bold
        align-self: stretch
        width: 19%
        min-width: 250px
        padding-top: 0.5rem
        background: $cb-primary
        font-size: 2.65vw
        color: white
        border-bottom: 4px solid $cb-black
        border-left: 4px solid $cb-black
    .task-list
        display: flex
        flex-flow: row wrap
        width: 81%
        font-size: 1.1rem
        background: $cb-white
        border-left: 4px solid $cb-black
        border-right: 4px solid $cb-black
        .item
            display: flex
            justify-content: space-between
            align-items: center
            width: 33.333%
            padding-left: 1rem
            font-size: 1.25vw
            border-bottom: 4px solid $cb-black
            .check
                position: relative
                width: 11%
                padding-left: 1rem
                aspect-ratio: 1/1
                outline: 4px solid $cb-black
                overflow: hidden
                &:before
                    content: ''
                    position: absolute
                    width: 100% 
                    height: 100%
                    left: 0
                    top: 0
                    transition: 0.35s all ease
                    opacity: 0
                &.complete:before
                    content: url(~/static/img/icon-right.svg)
                    height: 66%
                    width: 66%
                    left: 18%
                    top: 18%
                    opacity: 1
</style>