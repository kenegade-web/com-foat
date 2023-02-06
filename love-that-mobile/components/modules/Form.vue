<template lang='pug'>
.form-module
  .form
      p(v-if='!formResponse')
          label(for='username')
              span *
              | Name to Display
          input(type='text' v-model='entry.username')
          //- label(for='last_name')
          //-     span *
          //-     | Last Name
          //- input(type='text' v-model='entry.last_name')
          label.mb-0.pb-0.leading-5(for='email')
              span *
              | Comcast Employee Email
          span.text-sm.float-left.pl-3.pb-3 Work Email
          input(type='email' v-model='entry.email')
      .response(v-else)
          img.max-h-64.mx-auto.pb-2(:src='data.image')
          p.form-response(v-html='formResponse')
  footer
      button.primary(@click='handleForm' v-if='!formResponse') Submit
      .option(v-else)
          button.primary LET'S GO
          //- button.secondary(@click='handleView("leaderboard")') LEADERBOARD
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'formData' }), ...mapState(['view', 'formResponse']),
    },
    data() {
        return {
            entry: {
                username: '',
                email: '',
                score: '',
            }
        }
    },
    methods: {
        handleForm() {
            this.entry.score = this.$store.state.score
            const payload = this.entry
            this.$store.dispatch('postScore', { payload })
        },
        // handleView(val) {
        //     // this.$store.commit('handleView')
        //     val === 'restart' ? location.reload() : this.$store.commit('showLeaderboard')
        // },
    }
}
</script>

<style lang='sass' scoped>
.form-module
    display: flex
    justify-content: center
    position: relative
    width: 100%
    z-index: 1
    // @include max
    .enter
        display: grid
        grid-template-rows: 0.5fr 4fr 0.5fr
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        section
            .modal
                display: grid
                grid-template-rows: 1fr auto
                width: 80%
                height: auto
                margin-top: 25px
                border-radius: 14px
                opacity: 1 //
                translate: 0 //
                // background: rgb($sb-lightblue, 0.94)
                background: linear-gradient(152deg, rgb(white, 0.74) 70%, rgb(blue, .9) 71%, white 72%, rgb(lightblue, .9) 75%, rgb(white, 0.74))
                position: relative
                &:before
                    // content: url('~static/snowtop.svg')
                    position: absolute
                    width: 86%
                    height: 50px
                    margin-left: 7%
                    margin-top: -25px
                header, section, footer
                    @include flex-center
                    flex-direction: column
                    padding: 1em 5% 1rem
                header
                    // @include font-round-reg
                    font-size: 2rem
                    color: blue
                    h2
                        color: blue
                        font-size: 1.5rem
                section
                    // @include font-round-reg
                    display: flex
                    color: blue
                    padding-top: 0
                    .form
                        display: flex
                        flex-flow: column
                        justify-content: center
                        width: 100%
                        max-width: 80%
                        input, label
                            display: flex
                            font-size: 80%
                            font-weight: 500
                            text-align: left
                            padding: 0.5rem
                            font-weight: 600
                            span
                                font-size: 90%
                                text-align: left
                        input
                            border-radius: 10px
                            padding: 0.75rem 0.75rem 0.75rem 0.75rem
                            margin-bottom: 1em
                            border: 1px solid #d7d7d7
                            width: 100%
                            margin: auto auto 2%
                            font-size: 100%
                            font-weight: 300
                            &:focus-visible
                                outline-color: green
                                outline-style: solid
                        button
                            margin: 2rem auto
                footer
                    width: 90%
                    .option
                        width: 100%
                        display: flex
                        justify-content: space-evenly
                        button
                            height: 55px
                            font-size: 1.3rem
                            max-width: 230px
@media only screen and (max-device-width: 550px) and (orientation: portrait)
    .option
        flex-direction: column
        button
            margin: 4% auto

</style>
