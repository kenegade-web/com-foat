<template lang='pug'>
.question-screen
    .top(:class='currentCategory')
        h2 Category
        h1 {{ questions[currentCategory].title }}
    .bottom
        .options
            .question {{ currentQuestion.text }}
            .option(v-for='(option, id) in currentQuestion.options')
                span(:class='currentCategory') {{ data.letterArray[id] }}
                span {{ option }}
</template>

<script>
import { mapState } from 'vuex'
export default {
    mounted() {
        this.$store.dispatch('handleQuestion')
    },
    computed: {
        ...mapState([
            'data',
            'view',
            'currentCategory',
            'currentQuestion',
            'questions',
        ]),
    },
}
</script>

<style lang='sass' scoped>
.question-screen
    @include flex-center
    background-image: url('~assets/img/question-bg-0.jpg')
    background-size: cover
    width: 100%
    height: 100%
    .top
        position: absolute
        display: flex
        flex-direction: column
        justify-content: center
        text-transform: uppercase
        padding-top: 1.25rem
        background: rgb(255 255 255 / 0.6)
        height: 25%
        width: 100%
        top: 0
        h2
            font-family: 'XfinityBrownWeb Regular Web', sans-serif
            font-weight: 500
            font-size: 2rem
            z-index: 9
        h1
            font-size: 5rem
            z-index: 9
    .bottom
        position: absolute
        width: 100%
        height: 75%
        background: rgb(4 38 66 / 0.6)
        bottom: 0
        display: flex
        align-items: center
        .question
            font-size: 2.75rem
            margin-top: 1rem
            padding-left: 3rem
            z-index: 9
        .options
            display: flex
            flex-flow: row wrap
            padding: 0 4rem
            > .option
                display: flex
                justify-content: space-around
                font-size: 2.25rem
                align-items: center
                text-align: left
                width: 50%
                min-height: 180px
                span
                    padding-top: 8px
                span:first-child
                    @include flex-center
                    height: 100px
                    width: 115px
                    margin: 0 5%
                span:last-child
                    display: flex
                    align-items: center
                    text-align: left
                    width: 80%
                    margin-top: 5%
                    z-index: 9
.category-1
    background-color: $x-orange
    &.top
        color: $x-orange
.category-2
    background-color: $x-red
.category-3
    background-color: $x-purple
.category-4
    background-color: $x-green
.category-5
    background-color: $x-blue
</style>