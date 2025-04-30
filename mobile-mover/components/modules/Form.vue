<template lang='pug'>
.form-module.mx-auto
  .form.text-left
    p
      label(for='display_name')
        span *
        | Name to Display on the Leaderboard
      input(type='text' v-model='entry.display_name' placeholder="Name to Display")
      //- label.mb-0.pb-0.leading-5(for='email')
      //-   span *
      //-   | Comcast Employee Email
      //- input(type='email' v-model='entry.email' placeholder="first_last@comcast.com" )
      //- span.text-sm.float-left.pl-3.pb-3.text-gray-600 Work email only, please
      p.text-sm.float-left.pl-3.pb-3.text-red-600.w-full(v-if="this.errors.length") Please correct the following error(s):
        ul
          li(v-for="error in errors") {{ error }}
    //- .response(v-else)
    //-     img.max-h-64.mx-auto.pb-2(:src='data.image')
    //-     p.form-response(v-html='formResponse')
  footer
    button.primary(@click='checkForm') Submit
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
      }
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
        this.$store.commit('setUser', this.entry)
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
            font-size: 65%
            font-weight: 500
            text-align: left
            padding: 0.5rem
            font-weight: 600
            span
                font-size: 90%
                text-align: left
        label
          margin-top: 7%
        input
            border-radius: 10px
            padding: 0.5rem .5rem 0rem 1rem
            margin-left: auto
            margin-right: auto
            margin-bottom: .5em
            border: 1px solid #d7d7d7
            width: 90%
            font-weight: 300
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
    .option
        width: 100%
        display: flex
        justify-content: space-evenly
        button
            height: 40px
            font-size: 1.3rem
            max-width: 230px
            &.primary
              background: #672375
              border: 3px solid #230954
              &:hover
                  background: #7C2A8D
@media only screen and (max-device-width: 550px) and (orientation: portrait)
    .option
        flex-direction: column
        button
            margin: 4% auto
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
  .form-module
        .form
          max-width: 97%
          margin: 0 3%
          label
            margin: 0
          input
            padding: 1rem 0.5rem 1rem 1rem
        footer
          width: 100%
          text-align: right
          button
            max-width: 350px
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .form-module
      .form
        max-width: 100%
        label
          margin: 0
        input
          padding: 1rem 0.5rem 1rem 1rem
      footer
        width: 100%
        button
          margin: 10% 0
          max-width: 350px
</style>
