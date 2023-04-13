<template lang='pug'>
.form-module
  .form.text-left
    p
      input(type='text' v-model='entry.display_name' :placeholder='data.labels.name')
      input(type='email' v-model='entry.email' :placeholder='data.labels.email')
      span.text-sm.float-left.pl-3.pb-1 Work email only, please
      input(type='email' v-model='entry.ntid' :placeholder='data.labels.ntid')
      p.text-sm.float-left.pl-3.pb-3.text-red-300.w-full.error(v-if="this.errors.length") Please correct the following error(s):
        ul
          li(v-for="error in errors") {{ error }}
  footer
    button.mt-4.primary(@click='checkForm') {{data.button}}
    p.disclaimer {{data.disclaimer}}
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
        display_name: 'Ken',
        email: 'Ken@getrenegade.com',
        ntid: '123123'
      }
    }
  },
  methods: {
    checkForm(e) {
      this.errors = [];

      if (!this.entry.display_name) {
        this.errors.push("Name required.");
      }
      if (!this.entry.ntid) {
        this.errors.push("NTID required.");
      }
      if (!this.entry.email) {
        this.errors.push('Valid Comcast email required.');
      } else if (!this.validEmail(this.entry.email)) {
        this.errors.push('Valid Comcast email required.');
      }

      if (!this.errors.length) {
        this.$store.commit('setUser', this.entry)
      }

      e.preventDefault();
    },
    validEmail() {
      var re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return re.test(this.entry.email);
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
    .form
        display: flex
        flex-flow: column
        justify-content: center
        width: 100%
        max-width: 80%
        input, label
            display: flex
            font-size: 68%
            font-weight: 500
            text-align: left
            padding: 0.5rem
            font-weight: 600
            margin-bottom: 2rem
            span
                font-size: 90%
                text-align: left
        label
          margin-top: 7%
        input
            padding: 0.5rem 0.75rem 0.2rem 0.75rem
            margin-bottom: .75em
            border: 3px solid white
            border-radius: 10px
            background: #d7d7d7
            width: 100%
            font-weight: 300
            color: #444
            &::placeholder
              color: #777
            &:focus-visible
                outline-color: green
                outline-style: solid
            &:nth-child(1)
              margin-bottom: 2rem

        span
            margin-top: -4px
            margin-bottom: 1rem
        button
            margin: 2rem auto
footer
    width: 90%
    button
      border-width: 3px
      font-size: 1.3rem
      padding: 0.5rem 0.5rem 0.2rem 0.5rem
      // height: 60px
    .option
        width: 100%
        display: flex
        justify-content: space-evenly
        button
            height: 40px
            font-size: 1.3rem
            max-width: 230px
    .disclaimer
      font-size: 15px
      margin-top: 50px

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
  .form-module
      .form
        max-width: 100%
        p
          display: flex
          &.error
            ul
              display: flex
          input
            margin-bottom: 2rem
            width: 50%
            margin-right: 2%
          span
            position: absolute
            top: 64px
      footer
          .disclaimer
              margin-top: 20px
          button
            margin-top: 10px

@media (max-height: 700px) and (orientation: landscape)
  .form-module
      .form
        max-width: 100%
        p
          display: flex
          &.error
            ul
              display: flex
          input
            margin-bottom: 2rem
            width: 50%
            margin-right: 2%
          span
            position: absolute
            top: 64px
      footer
          .disclaimer
              margin-top: 20px
          button
            margin-top: 10px
            
@media only screen and (max-device-width: 550px) and (orientation: portrait)
    .option
        flex-direction: column
        button
            margin: 4% auto

</style>
