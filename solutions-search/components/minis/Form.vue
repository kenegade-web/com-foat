<template lang='pug'>
div(:class="{'-mt-60': this.isConfirm}")
  .confirmation.flex.flex-col(v-if="(this.isConfirm)")
    h2.text-3xl.text-center.font-bold.mb-4 Team {{this.formData.team_name}} is All Set?
    ul.text-center.mb-12.flex.flex-wrap
      li.font-normal.text-xl.border(v-for="member in teamMembers" class="w-1/3") {{ member.display_name }}
    .flex.flex-col
      button(@click='submitTeam') LET'S GO
      button.mb-4.secondary.small(@click='confirmTeam') GO BACK
  .flex(v-else)
    .form.mx-auto.text-left(:class="{'w-7/12': (isTeam && !isLeader) || !isTeam}")
      p.text-center.font-bold.mb-2(v-if='isTeam && isLeader') We need one team leader to enter your info.
      div
        p(v-if="isTeam && isLeader")
          label.mb-0.pb-0.leading-5(for='team_name')
            span *
            | Team Name to Display on the Leaderboard
          input(type='text' v-model='formData.team_name')
        p
          label.mb-0.pb-0.leading-5(for='display_name')
            span(v-if="isLeader && isTeam") *
              | Team Leader Name
            span(v-else) *
              | Member Name
          input(type='text' v-model='formData.display_name')
        p
          label.mb-0.pb-0.leading-5(for='email')
            span *
              | Comcast Employee Email
          input(type='email' v-model='formData.email')
          span.text-sm.float-left.pl-3.pb-3 Work email only, please
      div.text-sm.float-left.pl-3.pb-3.text-red-600.w-full(v-if="this.errors.length") Please correct the following error(s):
        ul
          li(v-for="error in errors") {{ error }}
      footer.pb-8.text-center
          button.primary(@click='checkForm' v-if='isTeam && !isLeader') Add Team Member
          button.primary(@click='checkForm' v-else) Submit
    .team-list.text-center(class="w-5/12" v-if="isTeam && !isLeader")
      h2.font-bold.text-2xl {{this.formData.team_name}} Members
        ul
          li.font-normal.text-xl(v-for="member in teamMembers") {{ member.display_name }}
          button.secondary(@click='confirmTeam') DONE
</template>

<script>
import { mapState } from 'vuex'
export default {
  computed: {
    ...mapState(['view', 'time', 'timeRaw', 'isTeam', 'isLeader', 'teamMembers'])
  },
  data() {
    return {
      errors: [],
      formData: {
        team_name: '',
        display_name: '',
        email: ''
      },
      isConfirm: false
    }
  },
  methods: {
    checkForm(e) {
      this.errors = [];
      if (!this.formData.display_name) {
        this.errors.push("Name required.")
      }
      if (!this.formData.email) {
        this.errors.push('Valid Comcast email required.')
      } else if (!this.validEmail(this.formData.email)) {
        this.errors.push('Valid Comcast email required.')
      }

      if (!this.errors.length) {
        this.$store.commit('setUser', this.formData)
        this.formData.display_name = ''
        this.formData.email = ''
      }
      e.preventDefault()
    },
    validEmail() {
      var re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return re.test(this.formData.email)
    },
    confirmTeam() {
      this.isConfirm = !this.isConfirm
    },
    submitTeam() {
      this.$store.dispatch('postTeam')
    }
  }
}
</script>

<style lang='sass' scoped>
.form
    display: flex
    flex-flow: column
    justify-content: center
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
.team-list
  button
    margin-top: 2%
    width: 60%
    background: none
    color: white
.confirmation
  button
    &.small
      margin-top: 2%
      width: 200px
      height: 20px
      padding: 6px 0 25px

@media (max-height: 650px)
  .form
    flex-flow: row
    p
      width: 48%
      margin: 0 1%
  footer
    padding-top: 1rem

</style>

