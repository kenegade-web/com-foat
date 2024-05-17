<template lang="pug">
.character-module(:class='selectedCharacterName.toLowerCase()' )
  include ../../assets/pug/characters
  //- include ../../assets/pug/joe_iso
  div.character-wrap#firstCharacters
    +svg-anne_iso.notSelected
    +svg-becky_iso.notSelected
    +svg-rachel_iso.notSelected
    +svg-shareen_iso.notSelected
    +svg-jeff_iso.notSelected
    +svg-joe_iso.notSelected
    +svg-stan_iso.notSelected
    +svg-rhonda_iso.notSelected
    +svg-max_iso.notSelected
    +svg-kirk_iso.notSelected
    +svg-lisa_iso.notSelected
    +svg-jill_iso.notSelected
    +svg-john_iso.notSelected
  div.character-wrap
    +svg-anne_iso.notSelected
    +svg-becky_iso.notSelected
    +svg-rachel_iso.notSelected
    +svg-shareen_iso.notSelected
    +svg-jeff_iso.notSelected
    +svg-joe_iso.notSelected
    +svg-stan_iso.notSelected
    +svg-rhonda_iso.notSelected
    +svg-max_iso.notSelected
    +svg-kirk_iso.notSelected
    +svg-lisa_iso.notSelected
    +svg-jill_iso.notSelected
    +svg-john_iso.notSelected
    //- +svg-joe_iso#joe
    //- +svg-joe_iso#joe

</template>
<script>
import { mapState } from 'vuex'
export default {
  computed: {
    ...mapState(['view', 'selectedCharacterName'])
  },
  mounted() {
    // this.showCharacters()
  },
  watch: {
    selectedCharacterName(val) {
      if (val == 'reset') {
         this.$nextTick(() => {
             this.showCharacters()
         })
        } else {
         this.$nextTick(() => {
             this.hideCharacters(val.toLowerCase())
         })
       }
    }
  },
  methods: {
    hideCharacters(val) {
      let svgs = document.getElementsByTagName('svg')
      for (let i = 0; i < svgs.length; i++) {
        svgs[i].id !==  val ? 
          svgs[i].classList.add('notSelected'): null
      }
    },
    showCharacters() {
      let svgs = document.getElementsByTagName('svg')
      for (let i = 0; i < svgs.length; i++) {
          svgs[i].classList.remove('notSelected')
      }
    }
  },
}
</script>
<style lang="sass" scoped>
.character-module
  display: flex
  position: relative
  // width: 100vw
  height: 100vh
  z-index: 11
  .character-wrap
    position: relative
    display: inline-flex
    justify-items: center
    align-items: center
    svg
      height: 80vh
      margin-top: 10vh
      margin-right: -60px
      margin-left: -60px
      opacity: 1
      transition: all 1s
      &.notSelected
        transform: matrix(0.5, 0, 0, 0.5, 2, 120)
        filter: blur(2px)
      &#joe
        height: 83vh
        margin-top: 13vh
        @at-root .joe#{&}
            margin-left: -7vw 
      &#becky
        margin-top: 10vh
      &#jill
        height: 80vh
        margin-top: 12vh
      &#anne
        scale: .9
        height: 80vh
        margin-top: 12vh
        margin-left: 3vw
      &#shareen
        margin-left: 3vw
      &#becky
        margin-left: 3vw
      &#jeff
        margin-left: 3vw
        height: 86vh
        margin-top: 10vh
      &#rachel
        height: 84vh
        margin-top: 25vh
        margin-right: .75vw
        margin-left: .5vw
    // @at-root .joe#{&}
    //     svg
    //       &#joe
    //         margin-left: -5vw 
    @at-root .max#{&}
        svg
          &#max
            margin-left: -1vw
@media only screen and (min-width: 1279px) and (min-height: 700px) and (orientation: landscape)
.character-module
    .character-wrap
        svg
            &#joe
                @at-root .joe#{&}
                    margin-left: -150px
            &#rachel
                @at-root .rachel#{&}
                    margin-left: -70px
            &#max
                @at-root .max#{&}
                    margin-left: -50px

// @media only screen and (width >= 1919px) and (height >= 1079px) and (orientation: landscape)
// .character-module
//     .character-wrap
//         svg
//             &#joe
//                 @at-root .joe#{&}
//                     margin-left: -70px
//             &#rachel
//                 @at-root .rachel#{&}
//                     margin-left: 0px
//             &#max
//                 @at-root .max#{&}
//                     margin-left: 10px


@media only screen and (min-width: 320px) and (max-width: 920px) and (orientation: portrait)
  .character-module
    .character-wrap
      svg
        width: 100vw
        &#anne
          margin-left: -3vw
        &#max
          margin-left: 3vw
        &#rachel
          margin-left: 150px
          margin-top: 35vh
    @at-root .jill#{&}
      .character-wrap
        svg
          &#jill
            margin-right: 0
    @at-root .joe#{&}
      .character-wrap
        svg
          &#joe
            margin-left: -80px
  
    @at-root .rachel#{&}
      .character-wrap
        svg
          &#rachel
            margin-left: 150px
    @at-root .max#{&}
      .character-wrap
        svg
          &#max
            margin-left: 0px
  
 
@media only screen and (min-aspect-ratio: 1 / 1) and (max-aspect-ratio: 5 / 3)
    .character-module
        .character-wrap
            svg
                &#joe
                    @at-root .joe#{&}
                        margin-left: -70px
                &#rachel
                    @at-root .rachel#{&}
                        margin-left: 0px
                &#max
                    @at-root .max#{&}
                        margin-left: 20px
            // margin-right: 0

@media (max-height: 700px) and (orientation: landscape)
    .character-module
        scale: 0.9
        margin-left: -10%
        .character-wrap
            svg
                &#anne
                    @at-root .anne#{&}
                        margin-left: 140px
                &#max
                    @at-root .max#{&}
                        margin-left: -10px
                &#joe
                    @at-root .joe#{&}
                        margin-left: -110px
                // margin-left: 10px
                &#rachel
                    @at-root .rachel#{&}
                        margin-left: 10px
                &#jill
                    @at-root .jill#{&}
                        margin-right: -150px
        .pop-over
            scale: 0.9
            margin-left: -10%
    

    
</style>
