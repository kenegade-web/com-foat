<template lang="pug">
.entry
    include ../../assets/pug/leaderboard
    .oly-rank 
        span # {{ rank+1 }}
    .oly-medal
        img(:src="medal+'-medal.svg'")
    .oly-name 
        span {{ name }}
    .oly-football.sport-stat 
        +footballicon
        span {{ football }}
    .oly-archery.sport-stat
        +archeryicon
        span {{ archery }}
    //- when basketball goes live, uncomment this section
    .oly-basketball.sport-stat
        +basketballicon
        span {{ basketball }}
    .oly-score
        span {{ score }}
</template>
<script>
export default {
    props: {
        rank: {
            type: Number,
            required: true
        },
        medal: {
            type: String,
            required: true
        },
        name: {
            type: String,
            required: true
        },
        correct: {
            type: Number,
            required: true
        },
        football: {
            type: Number,
            required: true
        },
        archery: {
            type: Number,
            required: true
        },
        basketball: {
            type: Number,
            required: false
        },
        score: {
            type: Number,
            required: true
        }
    }
}
</script>
<style lang="sass" scoped>
.entry
    display: grid
    //change to larger grid when b-ball goes live
    grid-template-columns: 40px 4fr 1fr 1fr 1fr 2fr
    // grid-template-columns: 40px 4fr 1fr 1fr 2fr
    color: white
    gap: 5px
    border-bottom: 1px solid transparentize($cb-white, .75)
    padding-left: 1%
    & > div
        display: flex
        justify-content: center
        align-items: center
    .oly-rank
        display: none

    .oly-medal
        img
            width: 100%
    .oly-name
        text-align: left
        font-size: 1.5rem
        line-height: 1.1
        display: flex
        align-items: center
        justify-content: start
        padding-top: 5px
        padding-left: 10px
    .oly-score
        @include paris-font
        position: relative
        margin-top: 6px
        font-size: 2.5rem
        display: flex
        justify-content: center
        align-items: center
        &::before
            position: absolute
            top: 3px
            content: 'SCORE'
            font-size: .8rem
            margin-right: 2px
    .sporticon
        width: 30px
        margin-top: 10px
    .sport-stat
        display: flex
        flex-direction: column
        justify-content: center
        align-items: center
        span
            font-size: 1.25rem
@media screen and (min-width: 1080px)
    .entry
        // change to larger grid when b-ball goes live
        grid-template-columns: 1fr 40px 4fr 1fr 1fr 1fr 2fr
        // grid-template-columns: 40px 40px 4fr 1fr 1fr 2fr
        .oly-rank
            display: flex
            font-size: 1.25rem
            justify-content: center
            align-items: center

    
</style>