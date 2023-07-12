<template lang='pug'>
.form-module
  p.text-center.-mb-10(v-if='players >= 2') We need one team leader to enter your info.
  .form.mx-auto.text-left(v-if="players < 2")
    p
      label.mb-0.pb-0.leading-5(for='display_name')
        span *
        | Name to Display on the Leaderboard
      input(type='text' v-model='formData.display_name')
    p
      label.mb-0.pb-0.leading-5(for='email')
        span *
        | Comcast Employee Email
      input(type='email' v-model='formData.email')
      span.text-sm.float-left.pl-3.pb-3 Work email only, please
      span.text-sm.float-left.pl-3.pb-3.text-red-600.w-full(v-if="this.errors.length") Please correct the following error(s):
        ul
          li(v-for="error in errors") {{ error }}
    //- .response(v-else)
    //-     img.max-h-64.mx-auto.pb-2(:src='data.image')
    //-     p.form-response(v-html='formResponse')
  .form.mx-auto.text-left.pt-12(v-else)
    p 
      label(for='display_name')
        span *
        | Name to Display on the Leaderboard
      input(type='text' v-model='formData.display_name')
    p
      label.mb-0.pb-0.leading-5(for='email')
        span *
        | Team Leader Employee Email
      input(type='email' v-model='formData.email')
      span.text-sm.float-left.pl-3.pb-3 Work email only, please
      span.text-sm.float-left.pl-3.pb-3.text-red-600.w-full(v-if="this.errors.length") Please correct the following error(s):
        ul
          li(v-for="error in errors") {{ error }}
    //- .response(v-else)
    //-     img.max-h-64.mx-auto.pb-2(:src='data.image')
    //-     p.form-response(v-html='formResponse')
  footer.pb-8.text-center
    button.primary(@click='checkForm') Submit
      //- button.secondary(@click='handleView("leaderboard")') LEADERBOARD
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
  computed: {
    ...mapState(['view', 'formResponse', 'time', 'timeRaw', 'players']),
  },
  data() {
    return {
      errors: [],
      formData: {
        display_name: 'ken',
        email: 'ken@ken.com',
      }
    }
  },
  methods: {
    // checkForm() {
    //   this.$store.commit('handleForm', false)
    //   this.$store.commit('handleIntro')
    // },
    checkForm(e) {

      this.errors = [];

      if (!this.formData.display_name) {
        this.errors.push("Name required.");
      }
      if (!this.formData.email) {
        this.errors.push('Valid Comcast email required.');
      } else if (!this.validEmail(this.formData.email)) {
        this.errors.push('Valid Comcast email required.');
      }

      if (!this.errors.length) {
        this.$store.commit('setUser', this.formData)
      }

      e.preventDefault();
    },
    validEmail() {
      var re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return re.test(this.formData.email);
    },
  }
}
</script>

<style lang='sass' scoped>
.form-module
    display: flex
    flex-direction: column
    position: relative
    width: 100%
    z-index: 1
    // height: 66%
    .form
        display: flex
        flex-flow: column
        justify-content: center
        width: 100%
        max-width: 80%
        input, label
            display: flex
            font-size: 85%
            font-weight: 500
            text-align: left
            padding: 0.5rem
            font-weight: 600
            span
                // font-size: 100%
                text-align: left
        label
            margin-top: 2%
        input
            color: black
            border-radius: 10px
            padding: 1rem 1rem 1rem 1rem
            margin-bottom: .5em
            border: 1px solid #d7d7d7
            width: 100%
            font-weight: 300
            &:focus-visible
                outline-color: green
                outline-style: solid
        button
            margin: 2rem auto
    footer
        width: 100%
        button
          padding: 0.75rem 0.25rem 0.45rem 0.25rem
          height: 60px
        .option
            width: 100%
            display: flex
            justify-content: space-evenly
            button
                height: 40px
                font-size: 1.3rem
                max-width: 230px

@media (max-height: 650px)
  .form-module
      .form
        flex-flow: row
        p
          width: 48%
          margin: 0 1%
      footer
        padding-top: 1rem

</style>
