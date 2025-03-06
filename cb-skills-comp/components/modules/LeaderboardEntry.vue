<template lang="pug">
.entry
    include ../../assets/pug/leaderboard
    .cb-skills-rank 
        span # {{ rank }}
    .cb-skills-name 
        span {{ name }}
    .cb-skills-score
        span {{ distance }}
</template>
<script>
export default {
    props: {
        rank: {
            type: Number,
            required: true
        },
        name: {
            type: String,
            required: true
        },
        distance: {
            type: String,
            required: true
        },
    }
}
</script>
<style lang="sass" scoped>
.entry
    display: grid
    grid-template-columns: 1fr 4fr 1fr
    color: white
    gap: 5px
    border-bottom: 1px solid transparentize($cb-white, .75)
    padding-left: 1%
    // height: 5dvh
    & > div
        display: flex
        justify-content: center
        align-items: center
    .cb-skills-rank
        display: flex
        font-size: 1.1rem
        justify-content: center
        align-items: center
    .cb-skills-name
        text-align: left
        font-size: 1.1rem
        line-height: 1.1
        display: flex
        align-items: center
        justify-content: start
        font-weight: 400
    .cb-skills-score
        position: relative
        margin-top: 12px
        font-size: 1.35rem
        display: flex
        justify-content: center
        align-items: center
        &::before
            position: absolute
            top: -8px
            content: 'DISTANCE'
            font-size: .5rem
            margin-right: 2px
@media (max-width: 980px)
    .entry
        .cb-skills-rank
            display: flex
            font-size: 1.5rem
            justify-content: center
            align-items: center
        .cb-skills-name
            text-align: left
            font-size: 1.4rem
            line-height: 1.1
            display: flex
            align-items: center
            justify-content: start
            font-weight: 400
        .cb-skills-score
            font-size: 1.6rem
            &::before
                position: absolute
                font-size: .6rem
    
</style>