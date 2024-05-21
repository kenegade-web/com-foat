<template lang='pug'>
include ../../assets/pug/characters
.outro-module#outro
    header
        h1 {{data.header}}
    section
        h2(v-html="data.headline")
        p(v-html="data.copy")
    #outroCharacters.character-art.relative(:class="{'shrink' : view !== 'outro'}")
        +svg-kirk_iso
        +svg-jeff_iso
        +svg-lisa_iso
        +svg-joe_iso
        +svg-stan_iso
        +svg-john_iso
        +svg-jill_iso
        +svg-rachel_iso
        +svg-shareen_iso
        +svg-rhonda_iso
    footer
        button.primary.sm(@click='handleRestart') {{data.button}}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'outroData' }), ...mapState(['view']) },
    mounted() {
        this.$store.commit('handleAnimate', 'charactersIn')
    },
    methods: {
        handleRestart() {
            this.$store.commit('handleRestart')
        },
    },
}
</script>

<style lang='sass' scoped>
.outro-module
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
            font-size: 3rem
            line-height: 3.5rem
            margin-bottom: 1rem
            transition: all 1s
        &.small
          h1
            font-size: 6rem
          h2
             font-size: 1.5rem
    section
        h2
            font-size: 1.75rem
            // font-weight: 600
            // margin-bottom: -1rem
            transition: all 1s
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
        z-index: 10
        button
            margin: 0 auto 2.5rem
            color: white
            border: 1.5px solid
            width: 40%
            border-radius: 17px
            font-size: 1.5rem
            font-weight: 400
            margin-top: 35vh
            &:hover
              background: white
              color: $now-lightgreen
    .character-art
        container-type: inline-size
        position: relative
        justify-content: center
        width: 100%
        transition: all .5s
        margin-top: 10vh
        svg
            width: auto
            height: 45vh
            position: absolute
            top: 0
            &#stan
                left: 8cqw
            &#rachel
                top: 6vh
                left: 32cqw
            &#john
                left: 18cqw
            &#jill
                left: 45cqw
            &#kirk
                left: 35cqw
                transform: scale(1.02)
            &#shareen
                top: 1vh   
                left: 64cqw  
            &#jeff
                left: 66cqw  
            &#rhonda
                top: 2vh   
                left: 73cqw  
            &#joe
                top: 2vh
                left: -6cqw  

@media (max-height: 700px) and (orientation: landscape)
    .outro-module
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
    .outro-module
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
        section
            p
                max-width: 96%  
        footer
            justify-content: center
            display: flex
            flex-flow: row
        .character-art
            margin-left: -15%
            svg
                width: auto
                height: 45vh
                position: absolute
                top: 0
                &#stan
                    left: 8cqw
                &#rachel
                    top: 8vh
                    left: 17cqw
                &#john
                    left: 18cqw
                &#jill
                    left: 55cqw
                &#kirk
                    left: 35cqw
                    transform: scale(1.02)
                &#shareen
                    top: 1vh   
                    left: 64cqw  
                &#jeff
                    left: 66cqw  
                &#rhonda
                    display: none
                &#lisa
                    left: -7cqw  
                &#joe
                    top: 2vh
                    left: -14cqw  
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .outro-module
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
@media only screen and (min-device-width: 1919px) and (min-device-height: 1079px) and (orientation: portrait)
    .outro-module
        scale: 1.1
        margin-top: 1vh
        header
            width: 100%
        section
            width: 100%
            p
                max-width: 90%
            ul
                max-width: 100%
                
@media only screen and (min-device-width: 1919px) and (min-device-height: 1079px) and (orientation: portrait)
    .outro-module
        scale: 1.1
        margin-top: 1vh
        header
            width: 100%
        section
            width: 100%
            p
                max-width: 90%
            ul
                max-width: 100%    
</style>
