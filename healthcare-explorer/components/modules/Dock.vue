<template lang='pug'>
.dock-module
    include ../../assets/pug/index
    ModulesTimer
    .task-list
        template(v-for='(item, i) in tasks')
            .item
                span(v-html="item")
                .check(v-if='checkIt || !checkIt' :class='{complete: complete[i + 1]}' )
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters(['tasks']), ...mapState(['dock', 'room', 'current', 'complete', 'modal', 'checkIt', 'wonPhone', 'wonPick', 'wonMatch', 'wonKiosk', 'wonMap', 'wonOffice', 'officeRight', 'clearChecks', 'videoWatched'])
    },
    watch: {
        // idk / force update
        // hacky hack hack
        // maybe use $el instead of document
        modal(val) {
            this.$store.commit('handleComplete')
            console.log('modal', val)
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
                if (this.current === 13 && this.wonOffice) {
                    this.$store.commit('handleOfficeRight')
                }
                if (this.current === 10 && this.videoWatched.includes(2)) {
                    this.$store.commit('handleOfficeRight')
                }
            }
        },
        officeRight() {
            if (this.current === 9 && this.complete[5]) {
                const check = document.querySelector('.task-list .item:nth-child(5) .check')
                check.classList.add('complete')
            }
            if (this.current === 10 && this.complete[6]) {
                const check = document.querySelector('.task-list .item:nth-child(6) .check')
                check.classList.add('complete')
                setTimeout(() => {
                    this.complete.length === 8 && this.complete.reduceRight((a, b) => a + b) === 7 && (this.$store.dispatch('endRound'),
                        setTimeout(() => {
                            this.$store.commit('handleDismissRound', false)
                            this.$store.dispatch('postScore')
                        }, 1000))
                }, 1500)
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
    z-index: 190
    max-width: 94%
    &:before
        content: 'Solutions Tracker'
        @include flex-center
        position: absolute
        color: white
        font-size:1.45vh
        // padding-top: 0.35rem
        width: 10%
        min-width: 200px
        text-transform: uppercase
        //background: $cb-secondary
        // outline: 4px solid $cb-black
        // border-radius: 12px 12px 0 0
        top: 1vh
        left: 2px
        height: 10px
        z-index: 180
    .timer
        @include flex-center
        @include x-font-bold
        align-self: stretch
        width: 10%
        min-width: 200px
        padding-top: .8rem
        background: $cb-primary
        font-size: 2.65vw
        color: white
        border-bottom: 4px solid $cb-black
        border-left: 4px solid $cb-black
    .task-list
        display: flex
        flex-flow: row wrap
        width: 90%
        font-size: 1.05rem
        background: $cb-white
        border-left: 4px solid $cb-black
        border-right: 4px solid $cb-black
        .item
            display: flex
            justify-content: space-between
            align-items: center
            width: 33.333%
            padding-left: 1vw
            padding-bottom: 0
            font-size: 1.4vw
            // line-height: .5rem
            border-bottom: 4px solid $cb-black
            span
                display: flex
                align-items: center
                line-height: 0.85
                height: 100%
                text-align: left
                padding-top: 4px
            .check
                position: relative
                // width: 11%
                height: 2.5vw
                width: 2.5vw
                min-width: 2.5vw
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
