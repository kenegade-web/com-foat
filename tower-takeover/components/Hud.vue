<template lang='pug'>
.hud-screen(:class='[{ freeze }, view]')
    template(v-if='view === "select" && !showInfo && !showResult')
        .button(
            v-for='(category, i) in data.categories',
            :class='`category-${i + 1}`'
        )
            button.select(@click='handleButton(`category-${i + 1}`)') {{ category }}
            button.select.glow {{ category }}
    template(v-else-if='view === "question" && !showResponse')
        .button.letter(
            v-for='(option, i) in currentQuestion.options',
            :class='currentCategory'
        )
            button(@click='handleAnswer($event)', :id='i') {{ data.letterArray[i] }}
            button#glow.glow {{ data.letterArray[i] }}
    template(v-else-if='view === "question" && showResponse && !showInfo')
        .button.main
            button(@click='handleNext()') Next Question
            button.glow Next Question
    template(v-else-if='view === "select" && showInfo && !showResult')
        .button.main
            button.category(@click='handleButton("next-category")') Choose Category
            button.category.glow Choose Category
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
            'categoryComplete',
            'categoryIncomplete',
            'currentLevel',
            'freeze',
            'showResponse',
            'showResult',
            'showInfo',
            'categories',
            'colors',
        ]),
    },
    methods: {
        handleButton(val) {
            this.view === 'start'
                ? (this.zoomIn(), this.handleAudio('play', 'music'))
                : this.view === 'intro'
                ? this.handleView('next-howto')
                : this.view === 'howto'
                ? (this.handleAudio('volume-down', 'music'), this.stepOut())
                : this.view === 'select'
                ? (this.selectOut(val), this.handleAudio('play', 'fly_in'))
                : val === 'next-category'
                ? this.nextCategory()
                : null
            //play audio
        },
        handleAnswer(event) {
            const el = event.target
            const id = el.id
            const glow = el.nextElementSibling
            const option = document.querySelector(`#id-${id}`)
            const border = document.querySelector('#border')
            console.log(event)
            // // Correct
            if (id === this.currentQuestion.correct + '') {
                // animate
                el.classList.add('correct')
                option.classList.add('correct')
                glow.classList.add('correct')
                border.classList.add('correct')
                // diable button
                this.$store.commit('toggleFreeze')
                //play audio
                // this.handleAudio('play', 'correct')
                setTimeout(() => {
                    // stop animate
                    el.classList.remove('correct')
                    option.classList.remove('correct')
                    glow.classList.remove('correct')
                    border.classList.remove('correct')
                    // enable button
                    this.$store.commit('toggleFreeze')
                }, 2000)
                this.$store.commit('handleAnswer')
                //play audio
                this.handleAudio('play', 'correct')
                //setup google and elevux reporting
                 this.$store.commit('GA_DATASET', {
                   question: this.currentQuestion.text,
                  choice: this.currentQuestion.options[id],
                  value: 1,
                  textvalue: 'correct'
                })
                this.$nextTick(()=>{
                  this.$store.dispatch('pushData')
                })
            }

            // // Incorrect
            if (id !== this.currentQuestion.correct + '') {
              // animate
                el.classList.add('incorrect')
                option.classList.add('incorrect')
                glow.classList.add('incorrect')
                border.classList.add('incorrect')
                // diable button
                this.$store.commit('toggleFreeze')
                setTimeout(() => {
                    // stop animate
                    el.classList.remove('incorrect')
                    option.classList.remove('incorrect')
                    glow.classList.remove('incorrect')
                    border.classList.remove('incorrect')
                    // enable button
                    this.$store.commit('toggleFreeze')
                }, 2000)
                //play audio
                this.handleAudio('play', 'incorrect')

                //setup google and elevux reporting
                this.$store.commit('GA_DATASET', {
                  question: this.currentQuestion.text,
                  choice: this.currentQuestion.options[id],
                  value: 0,
                  textvalue: 'incorrect'
                })
                this.$nextTick(()=>{
                  this.$store.dispatch('pushData')
                })
            }

            setTimeout(() => {
                if (this.currentLevel === 3) {
                    this.$store.commit('handleProgress')
                    this.$store.commit('toggleFreeze')
                    this.$store.commit('handleView', 'next-select')
                    this.$store.commit('toggleResponse')
                    setTimeout(() => {
                        !this.showResult && this.$store.commit('toggleInfo')
                    }, 5)
                    this.nextCategory()
                } else {
                    this.$store.commit('toggleResponse')
                }
            }, 2000)
        },
        handleNext() {
            this.$store.commit('handleQuestion')
            this.$store.commit('toggleResponse')
        },
        handleView(val) {
            if (this.showInfo) {
                this.$store.commit('toggleInfo')
                setTimeout(() => {
                    this.$store.commit('handleView', val)
                }, 250)
            } else {
                this.$store.commit('handleView', val)
            }
        },
        nextCategory() {
            const allComplete = [
                ...this.categoryComplete,
                ...this.categoryIncomplete,
            ].sort()
            const complete = [...this.categoryComplete].sort()
            console.log(allComplete)
            if (allComplete.length === 5 && complete.length === 5) {
                this.$store.commit('handleResult', 'win')
                this.handleView('next-result')
            } else if (allComplete.length === 5 && complete.length !== 5) {
                this.$store.commit('handleResult', 'lose')
                this.handleView('next-result')
            } else {
                this.handleView('next-category')
            }
        },
        handleAudio(mode, id) {
            console.log('mode:' + mode + '; id: ' + id)
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
        },
        zoomIn() {
            this.$store.commit('toggleFreeze')
            this.$store.commit('toggleLights')
            gsap.to('.outside-screen', {
                y: '11%',
                duration: 1.5,
                scale: 1.6,
                ease: 'power2.inOut',
            })
            gsap.to('.stadium-screen', {
                y: '-2%',
                scale: 0.8,
                duration: 1.5,
                ease: 'power4.inOut',
                onComplete: () => {
                    this.handleView('next-howto')
                },
            })
            gsap.to('.button.main', {
                bottom: '50%',
                duration: 1.5,
                ease: 'power2.inOut',
            })
            gsap.to('.suv', {
                x: '-150%',
                scale: 1.4,
                duration: 1.5,
                ease: 'power2.inOut',
            })
            gsap.to('.car', {
                x: '150%',
                scale: 1.4,
                duration: 1.5,
                ease: 'power2.inOut',
            }),
                gsap.to('.stadium-screen .title', {
                    y: '-6%',
                    duration: 1.5,
                    ease: 'power2.inOut',
                })
            this.$store.commit('toggleFlash')
        },
        stepOut() {
            const categories = this.categories
            const colors = this.colors
            this.$store.commit('toggleFreeze')
            gsap.to('.howto-screen .step', {
                opacity: 0,
                stagger: 0.25,
                ease: 'circ.inOut',
                onComplete: () => {
                    this.handleView('next-select')
                    setTimeout(() => {
                        gsap.set(' button.select', {
                            borderColor: '#fdfff5',
                        }),
                            gsap.set(' button.select.glow', {
                                opacity: 0,
                            })
                    }, 5)
                    setTimeout(() => {
                        categories.forEach((cat, i) => {
                            gsap.to(`.${cat} button.select`, {
                                borderColor: colors[i],
                                duration: 0.5,
                                delay: i / 4,
                            }),
                                gsap.to(`.${cat} button.select.glow`, {
                                    opacity: 1,
                                    borderColor: colors[i],
                                    duration: 0.5,
                                    delay: i / 4,
                                }),
                                gsap.to(`.${cat} #beams-shape svg`, {
                                    opacity: 1,
                                    fill: colors[i],
                                    duration: 0.5,
                                    delay: i / 4,
                                }),
                                gsap.to(`.${cat} #beams-glow svg`, {
                                    opacity: 1,
                                    fill: colors[i],
                                    duration: 0.5,
                                    delay: i / 4,
                                })
                        })
                    }, 500)
                    this.handleAudio('play', 'button_light_up')
                },
            }),
                gsap.to('.howto-screen .title', {
                    opacity: 0,
                    duration: 0.25,
                    delay: 0.75,
                }),
                gsap.to('.hud-screen', {
                    bottom: '-500px',
                    duration: 0.5,
                    ease: 'circ.inOut',
                }),
                gsap.to('.hud-screen', {
                    bottom: '2%',
                    duration: 0.5,
                    delay: 0.75,
                    ease: 'circ.inOut',
                    onComplete: () => {
                        this.$store.commit('toggleFreeze')
                    },
                })
        },
        selectOut(val) {
            this.$store.commit('toggleFreeze')
            gsap.to('.hud-screen', {
                bottom: '-500px',
                duration: 0.5,
                ease: 'circ.inOut',
                onComplete: () => {
                    this.handleView(val)
                },
            })
            gsap.to('.hud-screen', {
                bottom: '2%',
                duration: 0.5,
                delay: 0.75,
                ease: 'circ.inOut',
                onComplete: () => {
                    this.$store.commit('toggleFreeze')
                },
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.hud-screen
    position: fixed
    max-width: 100%
    height: 200px
    bottom: 0
    display: flex
    flex-wrap: wrap
    justify-content: center
    width: 100%
    z-index: 19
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
                border-color: $x-yellow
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
            padding: 1.4rem 0.5rem 1.3rem 0.5rem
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

@media (max-width: 1370px)
    .hud-screen
        width: 74%
        .button
            max-width: 255px
            button
                width: 230px
                font-size: 1.15rem
@media (max-width: 1270px)
    .hud-screen
        height: 250px
        padding-bottom: 50px
@media (max-width: 900px)
    .hud-screen
        width: 100%
@media (max-width: 768px)
    .hud-screen
        height: 335px
        padding-bottom: 50px
@media (max-width: 745px)
    .hud-screen
        height: 30%
        bottom: 0
        .button.main
            top: 50%
        &.question
            width: 85%
            margin-right: 25%
            .button.letter
                max-width: 45%
                button
                    width: 220px
</style>
