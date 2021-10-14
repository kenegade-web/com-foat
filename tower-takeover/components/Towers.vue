<template lang='pug'>
.towers-screen
    mixin tower
        #beams-glow
            svg
                use(xlink:href='#beams')
        #beams-shape
            svg
                use(xlink:href='#beams')
        #tower-glow
            svg
                use(xlink:href='#tower')
        #tower-shape
            svg
                use(xlink:href='#tower')
    .category-1.left_1
        +tower
    .category-2
        +tower
    .category-3
        +tower
    .category-4
        +tower
    .category-5
        +tower
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'
export default {
    mounted() {
        this.status()
    },
    computed: {
        ...mapState([
            'categoryComplete',
            'categoryIncomplete',
            'showInfo',
            'categories',
            'colors',
            'view',
        ]),
    },
    watch: {
        categoryComplete() {
            this.status()
        },
        categoryIncomplete() {
            this.status()
        },
        showInfo() {
            this.status()
        },
    },
    methods: {
        status() {
            this.categoryComplete.forEach((n) => {
                gsap.set(`.category-${n} #tower-shape`, {
                    zIndex: 12,
                }),
                    gsap.to(
                        `.category-${n} #tower-shape svg, .category-${n} #tower-glow svg, .category-${n} #beams-shape svg, .category-${n} #beams-glow svg, .category-${n} button.select, .category-${n} button.select.glow`,
                        {
                            fill:
                                this.categories.includes(`category-${n}`) &&
                                this.colors[
                                    this.categories.indexOf(`category-${n}`)
                                ],
                            color:
                                this.categories.includes(`category-${n}`) &&
                                this.colors[
                                    this.categories.indexOf(`category-${n}`)
                                ],
                            onComplete: () => {
                                if (this.view === 'select') {
                                    const btn = document.querySelector(
                                        `.category-${n} button.select`
                                    )
                                    btn.classList.add('freeze')
                                }
                            },
                        }
                    )
            }),
                this.categoryIncomplete.forEach((n) => {
                    gsap.to(
                        `.category-${n} #tower-shape svg, .category-${n} #tower-glow svg, .category-${n} #beams-shape svg, .category-${n} #beams-glow svg, .category-${n} button.select, .category-${n} button.select.glow`,
                        {
                            fill: 'gray',
                            borderColor: 'gray',
                            color: 'gray',
                            onComplete: () => {
                                if (this.view === 'select') {
                                    const btn = document.querySelector(
                                        `.category-${n} button.select`
                                    )
                                    btn.classList.add('freeze')
                                }
                            },
                        }
                    ),
                        gsap.to(
                            `.category-${n} #beams-shape svg, .category-${n} #beams-glow svg`,
                            {
                                opacity: 0.35,
                            }
                        )
                })
        },
    },
}
</script>

<style lang='sass' scoped>
.towers-screen
    display: flex
    flex-flow: row nowrap
    justify-content: space-around
    width: 80%
    min-width: 680px
    margin-bottom: -7%
    div
        width: 20%
        display: flex
        justify-content: center
        align-items: flex-start
    svg
        height: 60%
#beams-glow
    position: absolute
    height: 100%
    filter: url(#glow)
    animation: glowFade 4s infinite
    z-index: 12

#beams-shape
    position: absolute
    height: 100%
    z-index: 12
#tower-glow
    position: absolute
    height: 100%
    filter: url(#glow2)
    opacity: 0.35
    z-index: 5
    svg
        fill: $tt-white
#tower-shape
    position: absolute
    height: 100%
    z-index: 5
    svg
        fill: $tt-white
.category-1
    #beams-glow svg, #beams-shape svg
        fill: $x-orange
.category-2
    #beams-glow svg, #beams-shape svg
        fill: $x-red
.category-3
    #beams-glow svg, #beams-shape svg
        fill: $x-purple
.category-4
    #beams-glow svg, #beams-shape svg
        fill: $x-green
.category-5
    #beams-glow svg, #beams-shape svg
        fill: $x-yellow
.inside-screen .towers-screen
    svg
        height: 68%
        margin-top: -13%
</style>
