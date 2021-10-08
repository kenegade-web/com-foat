<template lang='pug'>
.hud-screen(:class='{ freeze }')
    include ../assets/html/svg
    template(v-if='view === "select"')
        .button(
            v-for='(category, i) in data.categories',
            :class='`category-${i + 1}`'
        )
            button(@click='handleButton(`category-${i + 1}`)') {{ category }}
            button.glow {{ category }}
    template(v-else-if='view === "question"')
        .button.letter(
            v-for='(letter, i) in data.letterArray',
            :class='currentCategory'
        )
            button(@click='handleAnswer($event)', :id='i') {{ letter }}
            button.glow {{ letter }}
    template(v-else)
        .button.main
            button(@click='handleButton') Take the Towers
            button.glow Take the Towers
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'
export default {
    computed: {
        ...mapState([
            'data',
            'view',
            'currentCategory',
            'currentQuestion',
            'freeze',
        ]),
    },
    methods: {
        handleButton(val) {
            this.view === 'start'
                ? this.zoomIn()
                : this.view === 'intro'
                ? this.handleView('next-howto')
                : this.view === 'howto'
                ? this.stepOut()
                : this.view === 'select'
                ? this.selectOut(val)
                : null
        },
        handleAnswer(event) {
            const el = event.target
            const id = el.id
            const option = document.querySelector(`#id-${id}`) // smells 🦨
            if (id === this.currentQuestion.correct + '') {
                el.classList.add('correct')
                option.classList.add('correct')
                this.$store.commit('handleFreeze')
                setTimeout(() => {
                    el.classList.remove('correct')
                    option.classList.remove('correct')
                    this.$store.commit('handleFreeze')
                }, 2000)
            }
            if (id !== this.currentQuestion.correct + '') {
                el.classList.add('incorrect')
                option.classList.add('incorrect')
                this.$store.commit('handleFreeze')
                setTimeout(() => {
                    el.classList.remove('incorrect')
                    option.classList.remove('incorrect')
                    this.$store.commit('handleFreeze')
                }, 2000)
            }
        },
        handleView(val) {
            this.$store.commit('handleView', val)
        },
        zoomIn() {
            this.$store.commit('handleFreeze')
            gsap.to('.view.outside', {
                scale: 1,
                y: '11%',
                duration: 1.5,
                scale: 1.6,
                ease: 'circ.out',
                // ease: 'expoScale(1, 1.65. power2.inOut)',
                onComplete: () => this.handleView('next-howto'),
            })
            gsap.to('.stage', {
                y: '-2%',
                width: '80%',
                duration: 1.5,
                ease: 'circ.out',
            })
            gsap.to('.button.main', {
                top: '35%',
                duration: 1.5,
                ease: 'circ.out',
            })
        },
        stepOut() {
            this.$store.commit('handleFreeze')
            gsap.to('.howto-screen .step', {
                opacity: 0,
                stagger: 0.25,
                ease: 'circ.inOut',
                onComplete: () => {
                    this.handleView('next-select')
                },
            }),
                gsap.to('.hud-screen', {
                    bottom: '-500px',
                    duration: 0.5,
                    ease: 'circ.inOut',
                })
            gsap.to('.hud-screen', {
                bottom: '-10px',
                duration: 0.5,
                delay: 0.75,
                ease: 'circ.inOut',
                onComplete: () => this.$store.commit('handleFreeze'),
            })
        },
        selectOut(val) {
            this.$store.commit('handleFreeze')
            gsap.to('.hud-screen', {
                bottom: '-500px',
                duration: 0.5,
                ease: 'circ.inOut',
                onComplete: () => {
                    this.handleView(val)
                },
            })
            gsap.to('.hud-screen', {
                bottom: '-10px',
                duration: 0.5,
                delay: 0.75,
                ease: 'circ.inOut',
                onComplete: () => {
                    this.$store.commit('handleFreeze')
                },
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.hud-screen
    position: absolute
    max-width: 100%
    height: 200px
    bottom: 0
    display: flex
    flex-wrap: wrap
    justify-content: center
    width: 100%
    z-index: 10
    &:after
        content: ''
        position: absolute
        display: block
        background: darken($tt-blue, 10%)
        border-radius: 12px 12px 0 0
        box-shadow: 0 0 60px darken($tt-blue, 10%)
        width: 100%
        height: 100%
        filter: url(#glow2)
        opacity: 0.2
    .button
        flex: auto
        display: flex
        max-width: 300px
        width: 100%
        justify-content: center
        align-items: center
        &.category-1
            button
                border-color: $x-orange
        &.category-2
            button
                border-color: $x-red
        &.category-3
            button
                border-color: $x-purple
        &.category-4
            button
                border-color: $x-green
        &.category-5
            button
                border-color: $x-blue
        &.letter
            max-width: 330px
            button
                padding: 1rem 2.5rem 0.6rem 2.5rem
                font-size: 2rem
        button
            position: absolute
            display: block
            width: 270px
            font-size: 1.3rem
            border: 6px solid
            text-transform: uppercase
            border-radius: 50px
            padding: 0.8rem 0.5rem 0.7rem 0.5rem
            background: rgb(0 15 30 / 15%)
            z-index: 10
            &.correct
                animation: correct 2s ease infinite
            &.incorrect
                animation: incorrect 2s ease infinite
            &.glow
                filter: url(#glow)
                pointer-events: none
        &.main
            position: absolute
            width: 100%
            max-width: 100%
            button
                padding: 1rem 2.5rem 0.8rem 2.5rem
                font-size: 2rem
                width: auto
</style>