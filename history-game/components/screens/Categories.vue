<template lang='pug'>
.category-screen
    .title Your Quiz Categories
    .steps(class="w-full")
        .category
          img(src='img/category-womens.png', class="mx-auto w-full")
        .category
          img(src='img/category-mobile.png', class="mx-auto w-full")
        .category
          img(src='img/category-stpatricks.png', class="mx-auto w-full")
</template>

<script>
import gsap from 'gsap'
export default {
    mounted() {
        this.stepIn()
    },
    // beforeUnmount() {
    //     this.stepOut()
    // },
    methods: {
        stepIn() {
            gsap.to('.category-screen .category', {
                opacity: 1,
                duration: 0.5,
                delay: 1,
                stagger: 0.35,
                ease: 'none',
            }),
            gsap.to('.category-screen .title', {
                opacity: 1,
                duration: 0.35,
                delay: 1.5,
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.category-screen
    @include flex-center
    @include x-font
    @include full
    flex-wrap: wrap
    height: auto
    top: 15vh
    .title
        width: 100%
        font-size: 4rem
        color: $tt-white
        text-transform: capitalize
        letter-spacing: 3px
        margin-bottom: 2rem
        opacity: 0
        z-index: 15
    .steps
        max-width: 75vw
        display: flex
        justify-content: space-between
        align-items: flex-start
        z-index: 15
        .category
            flex: 1
            margin: 0 1%
            opacity: 0
@media (max-width: 1366px) and (max-height: 768px)
  .category-screen
    top: 11vh

@media(max-width: 745px)
    .category-screen
        justify-content: flex-start
        .steps
            flex-flow: row wrap
            justify-content: center
            margin: 0 auto
            width: 80%
            .category
                flex: 0 46%

@media (max-height: 800px)
  .category-screen
    top: 5vh
    .title
        margin-top: 1rem
        font-size: 2rem
        margin-bottom: 1rem
    .steps
        max-width: 70vw
        width: 90%
        .category
          flex: 0 31%
@media (max-height: 376px)
  .category-screen
    top: 3vh
    .title
        font-size: 2rem
        margin-bottom: .2rem
</style>
