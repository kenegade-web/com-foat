<template lang='pug'>
include ../../assets/pug/characters
.intro-module#intro
    header
        h1 {{data.header}}
    section
        p(v-html="data.copy")
    footer
        button.primary.sm(@click='handleStart') {{data.button}}
    #introCharacters.character-art.relative(:class="{'shrink' : view !== 'intro'}")
        +svg-joe_iso.character
        +svg-max_iso.character
        +svg-rachel_iso.character
        +svg-jill_iso.character
        +svg-anne_iso.character
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'introData' }), ...mapState(['view', 'freeze']) },
    mounted() {
        this.$store.commit('handleAnimate', 'charactersIn')
    },
    methods: {
        handleStart() {
            if (this.freeze !== true) {
                
                this.$store.commit('handleAnimate', 'charactersOut')
                setTimeout(() => {
                    this.$store.commit('handleStart')
                    
                }, 100);
            }
            this.$store.commit('handleFreeze', { val: true, time: 1000 })
        },
    },
}
</script>

<style lang='sass' scoped>
.intro-module
    @include flex-center-fill
    justify-content: flex-start
    max-width: 800px
    flex-flow: column
    color: $now-lightgreen
    z-index: 200
    header, section, footer
        display: flex
        flex-flow: column
        justify-content: center
        // justify-content: flex-start
        // text-align: left
        width: 70%
    header
        transition: all 1s
        margin-top: 5vh
        h1
            @mixin x-font
            font-size: 4rem
            line-height: 3.5rem
            margin-bottom: 1rem
            transition: all 1s
        h2
            font-size: 2rem
            font-weight: 400
            margin-bottom: -1rem
            transition: all 1s
        &.small
          h1
            font-size: 6rem
          h2
             font-size: 1.5rem
    section
        h3
          font-size: 2.25rem
        p
            font-size: 1.5rem
            text-align: center
        ul
            max-width: 600px
            list-style: disc
            font-size: 1.35rem
            line-height: 2rem
            margin-bottom: 1.5rem
            margin-left: 1rem
            li
              margin-bottom: 1.15rem
    footer
        button
            margin: 0 auto 2.5rem
            color: white
            border: 1.5px solid
            width: 40%
            border-radius: 10px
            font-size: 1.5rem
            font-weight: 400
            margin-top: 2%
            &:hover
              background: white
              color: $now-lightgreen
    .character-art
        container-type: inline-size
        position: relative
        justify-content: center
        width: 100%
        transition: all .5s
        &.shrink
            transform: scale(0) translateY(200vh)
        svg
            width: auto
            height: 45vh
            position: absolute
            top: 0
            &#joe
                left: 4cqw
            &#rachel
                top: 6vh
                left: 35cqw
                z-index: 15
            &#max
                left: 16cqw
            &#jill
                left: 45cqw
            &#anne
                transform: scaleX(.9)
                top: 1vh   
                left: 62cqw


@media (max-height: 700px) and (orientation: landscape)
    .intro-module
        scale: 0.9
        header
            width: 115%
        section
            width: 115%
            p
                max-width: 90%
            ul
                max-width: 100%        
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .intro-module
        scale: 1
        justify-content: flex-start
        padding: 2rem 0.5rem 0 1rem
        .character-art
            margin-left:-30%
        header
            margin-top: 1vh
            margin-bottom: 4vh
            h1
                font-size: 6rem
                text-align: center
                line-height: 5rem
                margin-bottom: 2rem
        section
            p
                max-width: 96% 
        .character-art
            svg
                &#anne
                    transform: scaleX(.9)
                    top: 1vh   
                    left: 72cqw
        footer
            justify-content: center
            display: flex
            flex-flow: row
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .intro-module
        scale: 1
        margin-left: -5%
        header
            width: 100%
        section
            width: 100%
            p
                max-width: 90%
            ul
                max-width: 100%    
</style>
