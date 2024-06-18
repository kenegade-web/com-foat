<template lang='pug'>
include ../../assets/pug/joe_head
include ../../assets/pug/rachel_head
include ../../assets/pug/anne_head
include ../../assets/pug/max_head
include ../../assets/pug/jill_head

#question-mod.question-module.text-white(:class='data.name.toLowerCase()' )
    include ../../assets/pug/index
    header(v-if="!questionStage")
        p.text-4xl(v-if="!setupStage") {{ data.name }}
    
    section.setup(v-if='setupStage' :class="{'offscreenY':freeze}")
        p.text-3xl.uppercase(v-if="!questionStage") {{ data.name }}
        p.text-2xl.leading-normal {{ data.setup }}
        button.mt-4(@click="handleQuestionStage('discovery')").sm Got it
    
    section.discovery.flex.flex-col(v-if='discoveryStage')
        //- ModulesPopover(:currentDiscoveryIndex="currentDiscoveryIndex" :currentDiscovery="this.currentDiscovery" v-if="discoveryClicked")
        div(v-if="discoveryClicked" class="pop-over" :class="{'bottom-arrow-right first' : currentDiscoveryIndex == 1, 'bottom-arrow-left second' : currentDiscoveryIndex == 2 && !this.isPortrait, 'top-arrow-left second' : currentDiscoveryIndex == 2 && isPortrait, 'top-arrow-right third' : currentDiscoveryIndex == 3, 'top-arrow-left fourth' : currentDiscoveryIndex == 4, 'top-arrow-right fifth' : currentDiscoveryIndex == 5 }")
            button.discovery.closer(@click="toggleDiscovery") X
            p.text-2xl(v-html="this.currentDiscovery")
        .option.text-2xl(:class="{'invisible': discoveryClicked}" v-for='discovery, i in discoveryQuestions')
            button.discovery(@click='handleDiscovery' :data-info="discovery" :data-option='i + 1') ? 
        button(v-if="!discoveryClicked" @click="handleQuestionStage('question')").next Ready to suggest a package?
    
    section.question.question-wrap(v-if='questionStage')
        +svg-joe_head.head(v-if="data.name == 'Joe'")
        +svg-rachel_head.head(v-if="data.name == 'Rachel'")
        +svg-max_head.head(v-if="data.name == 'Max'")
        +svg-jill_head.head(v-if="data.name == 'Jill'")
        +svg-anne_head.head(v-if="data.name == 'Anne'")
        p.text-3xl.leading-normal(v-if='!response') {{ data.question }}
        p.result.relative(v-if='response') {{ this.isCorrect ? data.right.header : data.wrong.header }}
    
    footer.flex.flex-col.question-wrap(v-if="questionStage")
        p.response-text.mb-6.text-2xl.leading-normal(v-if='response' v-html="this.isCorrect ? data.right.response : data.wrong.response")
        .next(@click='handleNext' v-if='response')
                button(v-if='this.end').next Next
                button(v-else).next Spin again
        .buttons.flex.w-full(v-else)
            button.mb-6.mt-3(v-for='option, i in packageOptions' @click='handleAnswer' :data-choice="option" :data-option='i + 1' v-html="option")
        button(v-if="!response").text-link(@click="handleQuestionStage('discovery')") Let me check again.
    .question-bg(v-if="questionStage")
</template>
<script>
import { mapState, mapGetters } from 'vuex'
const landscape = window.matchMedia('only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)')
const shortLandscape = window.matchMedia('(max-height: 700px) and (orientation: landscape)')
const isLandscape = landscape.matches
const isShortLandscape = shortLandscape.matches
export default {
    data() {
        return {
            isCorrect: true,
            stage: 'setup',
            discoveryClicked: false,
            currentDiscovery: '',
            currentDiscoveryIndex: 0
        }
    },
    computed: {
        ...mapGetters({ data: 'characterData' }),
        ...mapState(['response', 'character', 'correct', 'freeze', 'end']),
        isPortrait() {
            let portrait = window.matchMedia('only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)')
            return portrait.matches
        },
        discoveryQuestions() { return this.data.discovery.slice(1) },
        packageOptions() { return this.data.options.slice(1) },
        setupStage() {
            return this.stage == 'setup'
        },
        discoveryStage() {
            return this.stage == 'discovery'
        },
        questionStage() {
            return this.stage == 'question'
        },
        responseStage() {
            return this.stage == 'response'
        },
    },

    methods: {
        toggleDiscovery() {
            this.discoveryClicked = !this.discoveryClicked
        },
        handleDiscovery(event) {
            this.toggleDiscovery()
            this.currentDiscovery = event.target.dataset.info
            this.currentDiscoveryIndex = event.target.dataset.option
        },
        handleQuestionStage(val) {
            this.stage = val
            this.discoveryClicked = false
        },
        handleAnswer(event) {
            const isCorrect = +event.target.dataset.option === this.data.correct
            this.$store.commit('handleAnswer', isCorrect)
            event.currentTarget.classList.add(isCorrect ? 'correct' : 'incorrect')
            this.isCorrect = isCorrect
            +event.target.dataset.option === this.data.correct
                ? (this.$store.commit('handleAnswer', true),
                    event.currentTarget.classList.add('correct'),
                    this.isCorrect = true)
                : (this.$store.commit('handleAnswer', false),
                    event.currentTarget.classList.add('incorrect'),
                    this.isCorrect = false)
                    setTimeout(() => this.$store.commit('handleResponse', true), 200)
            //SET UP ANALYTICS
            this.$store.commit('GA_DATAHANDLE', {
                    question: this.data.setup,
                    choice: event.target.dataset.choice,
                    category: 'Now Navigator | ' + this.data.name,
                }
            )
        },
        handleNext() {
            this.handleQuestionStage('setup')
            this.$store.commit('setFreeze', true)
            this.handleView()
        },
        handleView() {
            this.$store.commit('handleView')
        },
    },
}
</script>
<style lang='sass' scoped>
.question-module
    // background: black
    display: grid
    grid-template-rows: 0.25fr .5fr 1.25fr
    width: 100%
    height: 100%
    position: absolute
    z-index: 100
    header, section, footer
        @include flex-center
    header
        margin-top: 5%
        margin-bottom: 5%
        p
            @include x-font-bold
            font-weight: 400
            text-transform: uppercase
            letter-spacing: 1px
            padding-top: 1rem
            color: $now-lightgreen
    section
        flex-flow: column
        padding: 0.25rem 0.25rem
        &.setup
            @include box-shadow
            transition: all 1s
            padding: 2.5rem 1rem
            width: 25%
            margin: auto
            background: $now-lightgreen
            border-radius: 10px
            border: solid 1.5px white
            margin-top: 22vh
            p
                padding: .25rem 0
            button
                background: white
                color: $now-lightgreen
                padding: .6rem 0.8rem .4rem 0.8rem
                &:hover
                    background: $now-lightgreen
                    color: white
            @at-root .rachel#{&}
                margin-top: 39vh
                width: 37%
                padding: 1.5rem 1rem
        &.question
            margin-top: 5vh
            p
                max-width: 70%
        .head
            width: 25vh
            background: white
            border-radius: 100%
        p
            flex-flow: column
            padding: 0.25rem 0.5rem
            // margin: 0 10%
            font-weight: 400

            &.response-text
              margin-bottom: 5%
              margin-top: 1rem

            &.result
                position: relative
                margin: 1%
                color: white
                line-height: 1
                font-size: 2.75rem
                padding-bottom: 0
                font-weight: 600
                #correct, #incorrect
                      position: absolute
                      width: 80px
                      height: 80px
                      top: -12px
                      margin-left: -45%
                      border: 5px solid
                      border-radius: 100px
                      padding: 10px 9px
        &.discovery
            height: 70vh
            justify-content: space-around
            .option
                position: relative
                &:nth-child(1)
                    right: 160px
                &:nth-child(2)
                    left: 150px
                &:nth-child(3)
                    right: 170px
                &:nth-child(4)
                    left: 130px
                &:nth-child(5)
                    right: 120px
            .pop-over
                @include box-shadow
                position: relative
                background: white 
                color: $now-lightgreen
                position: relative
                width: 35vw
                max-width: 451px
                min-width: 300px
                padding: 1rem 2.5rem
                border-radius: 10px
                border: 1.5px solid $now-lightgreen
                button.closer
                    position: absolute
                    font-size: 1rem
                    color: white
                    line-height: 0
                    width: 40px
                    height: 41px
                    top: -10px
                    right: -10px
                    padding-top: 13px
                    padding-lefT: 13px
                    &:hover
                        color: $now-lightgreen
                &:before
                    content: ""
                    width: 0px
                    height: 0px
                    position: absolute
                &.first
                    top: -11vh
                    right: 21vw
                    @at-root .rachel#{&}
                        top: -2vh
                        right: 19vw
                    @at-root .jill#{&}
                        top: -13vh
                        right: 19vw
                &.second
                    top: -10vh
                    right: -18vw
                    @at-root .rachel#{&}
                        top: 0vh
                        right: -17vw
                &.third
                    top: 10vh
                    right: 15vw
                    @at-root .rachel#{&}
                        top: 30vh
                        right: 17vw
                &.fourth
                    top: 15vh
                    right: -16vw
                    @at-root .rachel#{&}
                        top: 27vh
                &.fifth
                    right: 15vw
                    top: 15vh
                    @at-root .rachel#{&}
                        top: 30vh
                        right: 15vw
                &.bottom-arrow-right
                    &:before
                        border-left: 25px solid transparent
                        border-right: 44px solid $now-lightgreen
                        border-top: 12px solid $now-lightgreen
                        border-bottom: 20px solid transparent
                        left: 344px
                        bottom: -33px
                        transform: skewX(40deg)
                &.bottom-arrow-left
                    &:before
                        content: ""
                        width: 0px
                        height: 0px
                        position: absolute
                        border-left: 44px solid $now-lightgreen
                        border-right: 25px solid transparent
                        border-top: 12px solid $now-lightgreen
                        border-bottom: 20px solid transparent
                        left: 4px
                        bottom: -33px
                        transform: skewX(-40deg)
                &.top-arrow-right
                    .closer
                        left: -10px
                    &:before
                        content: ""
                        width: 0px
                        height: 0px
                        position: absolute
                        border-left: 25px solid transparent
                        border-right: 44px solid $now-lightgreen
                        border-top: 20px solid transparent
                        border-bottom: 12px solid $now-lightgreen
                        left: 274px
                        top: -33px
                        transform: skewX(-40deg)
                &.top-arrow-left
                    &:before
                        content: ""
                        width: 0px
                        height: 0px
                        position: absolute
                        border-left: 44px solid $now-lightgreen
                        border-right: 25px solid transparent
                        border-top: 20px solid transparent
                        border-bottom: 12px solid $now-lightgreen
                        left: 34px
                        top: -33px
                        transform: skewX(40deg)

        // .buttons
        button
            @include box-shadow
            width: 50%
            font-size: 1.4rem
            padding: 1rem 0.8rem .64rem 0.8rem
            border-width: 1.5px
            &:hover
                background: white
                color: $now-lightgreen
            &.next
                width: 25vw
            &.discovery
                width: 70px
                height: 70px
                font-size: 2.4rem
                font-weight: bold
                background: $now-lightgreen
                border-radius: 100%
                border-width: 2px
                &:hover
                    background: white
                    color: $now-lightgreen
                
    footer
        justify-content: flex-start
        width: 80vw
        margin: auto
        max-width: 700px
        @at-root .anne#{&}
            max-width: 1000px
            p
                font-size: 1.4rem
        @at-root .max#{&}
            max-width: 1000px
            p
                font-size: 1.4rem
        .buttons
            justify-content: center
            button
                width: 40%
                font-size: 1.4rem
                padding: 1rem 0.8rem .64rem 0.8rem
                border-width: 1.5px
                &:nth-last-child(1)
                    margin-left: 5vw
                &:hover
                    background: white
                    color: $now-lightgreen
        .next
            width: 80%
            align-self: center
            padding-bottom: 20px
            // border-width: 1.5px
            button
                width: 60%
                font-size: 1.4rem
                padding: 0.8rem 0.8rem 0.34rem 0.8rem
                border-width: 1.5px
                &:hover
                    color: $now-lightgreen
                    background: white
    .question-bg
        @include flex-center-absolute
        z-index: -1
        background: url('~/static/img/now-bg-land.jpg')
        background-size: cover

@media (max-height: 700px) and (orientation: landscape)
  .intro-module
      scale: 0.9
      margin-lefT: -10%
      header
          width: 115%
      section
          width: 115%
          p
              max-width: 90%
          ul
              max-width: 100%        

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .question-module
        section
            &.setup
                margin-top: 32vh
                width: 50%
                @at-root .rachel#{&}
                    margin-top: 0
                    width: 65%
            &.discovery
                height: 75vh
                margin-top: 5vh
                .option
                    @at-root .rachel#{&}
                        top: 4vh
                        right: 25vw
                        &:nth-child(2)
                            left: 30vw
                        &:nth-child(4)
                            left: 30vw
                .pop-over
                    padding: 1rem 0
                    p
                        margin-right: 5%
                        margin-left: 5%
                    &.bottom-arrow-right
                        padding: 1rem 0
                        &:before
                            left: 155px
                            bottom: -43px
                            border-left: 26px solid transparent
                            border-right: 27px solid $now-lightgreen
                            border-top: 22px solid $now-lightgreen
                            border-bottom: 20px solid transparent
                        @at-root .rachel#{&}
                            top: 10vh
                    &.top-arrow-right
                        padding: 1rem 0
                        
                        &.third
                            top: 20vh
                            @at-root .rachel#{&}
                                top: 40vh
                        &.fifth
                            top: 23vh
                            right: 23vw
                            @at-root .rachel#{&}
                                top: 40vh
                        &:before
                            left: 215px
                    &.top-arrow-left
                        &.second
                            top: 20vh
                            padding: 1rem 0
                    &.top-arrow-left
                        &.second
                            top: 20vh
                            padding: 1rem 0
                            @at-root .rachel#{&}
                                top: 40vh
                        &.fourth
                            top: 20vh
                            right: -22vw
                            padding: 1rem 0
                            @at-root .rachel#{&}
                                top: 43vh
                            
            &.question
                .result
                    margin-top: 4vh
            button
                &.next
                    margin-top: 4vh
                    width: 50vw
                    font-size: 1.6rem
        footer
            .buttons
                @mixin flex-center
                flex-direction: column
                align-items: center
                button
                    width: 75%
                    margin-top: 2vh
                    &:last-child
                        margin-left: 0
                        margin-bottom: 5vh
            button
                &.next
                    margin-top: 5vh


        
@media (max-height: 700px) and (orientation: landscape)
    .question-module
        scale: .9
        margin-left: 0%
        header
            margin-bottom: 3%
            margin-top: 3%
        section
            button
                &.next
                    margin-top: 7vh
    .question-bg
        scale: 1.2



        // section
        //     p
        //         line-height: 1.35
        //         &.result
        //             margin: 2rem
        //         &.response-text
        //             margin-bottom: 1rem
        // footer
        //     flex-flow: row wrap
        //     align-self: center
        //     justify-self: center
        //     width: 90%
        //     .option
        //         width: 48%
        //         margin: 1% auto
        //         button
        //             min-height: 88px
        //             line-height: 1.2

// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
//     .question-module
//         scale: 1
//         height: 100%
//         header
//             margin-top: 0
//         section
//             p
//                 line-height: 1.35
//                 &.result
//                     margin: 2rem
//                 &.response-text
//                     margin-bottom: 1rem
//         footer
//             flex-flow: row wrap
//             align-self: center
//             justify-self: center
//             width: 80%
//             .option
//                 width: 48%
//                 margin: 1% auto
//                 button
//                     min-height: 88px
//                     line-height: 1.2



</style>
