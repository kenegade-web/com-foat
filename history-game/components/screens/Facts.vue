<template lang='pug'>
.modal-screen
    .closer.bg-red-700.closer.cursor-pointer.h-12.rounded-full.w-12.absolute.right-0.top-0.mt-6.mr-6.z-50(class="hover:bg-red-600" @click="$store.commit('toggleModal')") X
    .title Discover More History
    .sub-title Want to go for a perfect score? Brush up on your history with the links below, and try to earn all 300 miles.
    .categories(class="w-full")
        .category
          img(src='img/baseball-text.png', class="mx-auto w-full")
          .fact-container.bg-gray-900.rounded-2xl.bg-opacity-75.p-5
            .fact-link.underline(v-for="fact in data.facts.category1")
              a(:href="fact.link" target="_blank") {{fact.text}}
        .category
          img(src='img/earthday-text.png', class="mx-auto w-full")
          .fact-container.bg-gray-900.rounded-2xl.bg-opacity-75.p-5
            .fact-link.underline(v-for="fact in data.facts.category2")
              a(:href="fact.link" target="_blank") {{fact.text}}
        .category.pt-3
          img(src='img/home-text.png', class="mx-auto w-full")
          .fact-container.bg-gray-900.rounded-2xl.bg-opacity-75.p-5
            .fact-link.underline(v-for="fact in data.facts.category3")
              a(:href="fact.link" target="_blank") {{fact.text}}

</template>

<script>
import gsap from 'gsap'
import {mapState} from 'vuex'
export default {
    mounted() {
        this.stepIn()
    },
    beforeUnmount() {
        this.stepOut()
    },
    methods: {
        stepIn() {
            gsap.to('.modal-screen .category', {
                opacity: 1,
                duration: 0.35,
                delay: .5,
                stagger: 0.25,
                ease: 'none',
            })
        //         gsap.to('.modal-screen .title', {
        //             opacity: 1,
        //             duration: 0.35,
        //             delay: 1.5,
        //         })
        },
    },
    computed:{
      ...mapState(['data'])
    }
}
</script>

<style lang='sass' scoped>
.modal-screen
    @include flex-center
    @include x-font
    @include full
    flex-wrap: wrap
    height: 100%
    background: rgba(0,0,0,.95)
    z-index: 110
    padding-top: 9vh
    padding-bottom: 30vh
    .title
        width: 100%
        font-size: 4rem
        color: $tt-white
        text-transform: capitalize
        letter-spacing: 3px
        margin-bottom: 0rem
        opacity: 1
        z-index: 15
    .sub-title
      margin-bottom: 40px
    .categories
        max-width: 75vw
        display: flex
        justify-content: space-between
        align-items: flex-start
        z-index: 15
        .category
            flex: 1
            margin: 0 2%
            opacity: 0
        img
          max-width:250px
          margin: 0 auto 20px
    .fact-link
      font-size:1.25rem
        letter-spacing: -0.025rem
      margin: 3% auto
    .closer
      padding-top:5px
.tune-in
  font-size: 1.3rem
@media (max-width: 1366px) and (max-height: 768px)
  .modal-screen
    padding-top: 4vh
    .sub-title
      margin-bottom: 15px
    .categories
        max-width: 90vw

@media(max-width: 745px)
    .modal-screen
        justify-content: flex-start
        .steps
            flex-flow: row wrap
            justify-content: center
            margin: 0 auto
            width: 80%
            .category
                flex: 0 46%
@media (max-height: 376px)
  .modal-screen
    top: 3vh
    .title
        font-size: 2rem
        margin-bottom: .2rem

@media (max-height: 800px)
  .modal-screen
    padding-top: 0
    .title
      font-size: 2.3rem
    .sub-title
      font-size: 1.5rem
      margin-bottom: 20px
    .fact-link
      font-size: 1.25rem
    .category
      >img
        max-width: 200px
</style>
