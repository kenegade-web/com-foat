<template lang='pug'>
.form-module.mx-auto
  .form.mx-auto(v-if="!this.showConfirmation")
    p
      label(for='display_name')
        span
        | Name to Display on the Leaderboard
      input(type='text' v-model='entry.display_name' placeholder="Leaderboard Name")
      //- label.mb-0.pb-0.leading-5(for='email')
      //-   span *
      //-   | Comcast Employee Email
      //- input(type='email' v-model='entry.email' placeholder="first_last@comcast.com" )
      //- span.text-sm.float-left.pl-3.pb-3.text-gray-600 Work email only, please
      p.text-sm.float-left.pl-3.pb-3.text-red-600.w-full(v-if="this.errors.length") Please correct the following error(s):
        ul
          li(v-for="error in errors") {{ error }}
    footer.mx-auto
      button.primary(@click='checkForm') Submit
  .response(v-else)
      p.form-response You're all set!<br/>See you on the leaderboard!
      //- button.secondary(@click='handleView("leaderboard")') LEADERBOARD
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
  computed: {
    ...mapGetters({ data: 'formData' }), ...mapState(['view', 'formResponse', 'time', 'timeRaw']),
  },
  data() {
    return {
      errors: [],
      entry: {
        display_name: '',
        email: '',
      },
      showConfirmation: false,
    }
  },
  methods: {
    checkForm(e) {
      this.errors = []

      if (!this.entry.display_name) {
        this.errors.push("Name required.")
      }
      // if (!this.entry.email) {
      //   this.errors.push('Valid Comcast email required.')
      // } else if (!this.validEmail(this.entry.email)) {
      //   this.errors.push('Valid Comcast email required.')
      // }

      if (!this.errors.length) {
        this.showConfirmation = true
        setTimeout(() => {
          this.$store.commit('handleAnimate', 'hideIntro')
        }, 2250)
        setTimeout(() => {
          this.$store.commit('setUser', this.entry)
        }, 2750)
      }

      e.preventDefault()
    },
    validEmail() {
      var re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      return re.test(this.entry.email)
    },
  }
}
</script>

<style lang='sass' scoped>
.form-module
  display: flex
  flex-direction: column
  position: relative
  width: 90%
  z-index: 1
  .form
      display: flex
      flex-flow: column
      justify-content: center
      width: 100%
      max-width: 80%
      input, label
          display: flex
          font-weight: 500
          padding: 0.5rem
          // font-weight: 600
          color: black
          span
              font-size: 90%
      label
        font-size: 65%
        margin: 3% auto 0%
        display: block
        text-align: center
      input
          border-radius: 10px
          padding: .5rem 1rem
          margin-left: auto
          margin-right: auto
          margin-bottom: 1em
          border: 1px solid #d7d7d7
          width: 90%
          font-weight: 300
          text-align: center
          &:focus-visible
              outline-color: green
              outline-style: solid
      button
          margin: 2rem auto
  footer
      width: 90%
      button
        padding: 0.75rem 0.25rem 0.45rem 0.25rem
        height: 60px
        align-self: flex-end
        margin-bottom: 1.5rem
        // &.primary
        //     background: #672375
        //     border: 3px solid #230954
        //     &:hover
        //         background: #7C2A8D
  .response
    margin-bottom: 10vh
    p
      @include x-font
      font-weight: 400
      letter-spacing: -1px
      line-height: 1.2
      margin-top: 1rem


@media only screen and (min-device-width: 320px) and (max-device-width: 1024px) and (orientation: landscape)
  .form-module
        .form
          max-width: 97%
          margin: 0 3%
          label
            margin: 0
          input
            font-size: 1.5rem
            max-width: 400px
            padding: .5rem
            margin-bottom: 0
          footer
            width: 100%
            margin-top: 0
            button
              max-width: 250px
              margin-top: 1.4rem
              height: 50px
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .form-module
      .form
        max-width: 100%
        label
          margin: 7% auto 2%
        input
            font-size: 1.5rem
            max-width: 400px
            padding: .5rem
            margin-bottom: 0
        footer
          width: 100%
          margin-top: 0
          button
            max-width: 250px
            margin-top: 1.4rem
            height: 50px
</style>
