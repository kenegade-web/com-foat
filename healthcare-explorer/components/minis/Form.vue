<template lang='pug'>
div(:class="{'mt-0': this.isConfirm}")
  .confirmation.flex.flex-col(v-if="(this.isConfirm)")
    h2.text-3xl.text-center.font-bold.mb-4 Is team {{this.formData.team_name}}  all set?
    ul.text-center.mb-12.flex.flex-wrap
      li.font-normal.text-xl.border(v-for="member in teamMembers" class="w-1/3") {{ member.display_name }}
    .flex.flex-col
      button.primary(@click='submitTeam') LET'S GO
      button.mb-4.secondary.small(@click='confirmTeam') GO BACK
  .flex(v-else)
    .form.mx-auto.text-left.cb-inner(:class="{'w-7/12': (isTeam && !isLeader) || !isTeam, isTeam, isLeader: !isLeader}")
      p.text-center.font-bold.mb-2(v-if='isTeam && isLeader') We need one team leader to enter your info.
      div.w-100.flex.mx-auto
        p
          label.mb-0.pb-0.leading-5(for='display_name')
            span(v-if="isLeader && isTeam") *
              | Team Leader Name
            span(v-else) *
              | Full Name
          input(type='text' v-model='formData.display_name')
        p
          label.mb-0.pb-0.leading-5(for='email')
            span *
              | Work Email
          input(type='email' v-model='formData.email')
          span.text-sm.float-left.pl-3 Email will be used for prizing.
        p(v-if="isTeam && isLeader")
          label.mb-0.pb-0.leading-5(for='team_name')
            span *
            | Team Name to Display on the Leaderboard
          input(type='text' v-model='formData.team_name')
        p.checkbox.mt-3
          input(type='checkbox' name="marketing" v-model='formData.marketing')
          label.mb-0.pb-0.leading-5(for='marketing')
            span
              | I would like to receive Comcast Business email updates on products, services, news, and events. We will handle your contact details in line with our privacy policy. 
      div.text-sm.float-left.pl-3.pb-3.text-red-600.w-full(v-if="this.errors.length") Please correct the following error(s):
        ul
          li(v-for="error in errors") {{ error }}
      footer.pb-8.text-center
        button.secondary(@click='checkForm' v-if='isTeam && !isLeader') Add Team Member
        button.primary(@click='checkForm' v-else) Submit
    .team-list.text-center(class="w-5/12 flex -mt-12 flex-col justify-center" v-if="isTeam && !isLeader")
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
        display_name: 'Ken Hall',
        email: 'khall@renegadecommunications.com',
        marketing: true
      },
      isConfirm: false
    }
  },
  methods: {
    checkForm(e) {
      this.errors = []
      if (!this.formData.display_name) {
        this.errors.push("Name required.")
      }
      if (!this.formData.email) {
        this.errors.push('Valid email required.')
      } else if (!this.validEmail(this.formData.email)) {
        this.errors.push('Valid email required.')
      }

      if (!this.errors.length) {
        this.$store.commit('setUser', this.formData)
        this.formData.display_name = ''
        this.formData.email = ''
      }
      e.preventDefault()
    },
    validEmail() {
      var re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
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
    margin-top: 2em
    p:nth-child(2)
      margin-top: 3px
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
            border: 3px solid #192f61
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

// ////
.cb-inner
  max-width: 98%
  & > div
    flex-flow: row wrap
    width: 80%
    max-width: 900px
    p
      width: 98%
      margin: 0 1%
      &:last-child
        label
          margin-top:  0.5rem
      &.checkbox
        width: 100%
        display: flex
        flex-direction: row
      
        input
          transform: scale(1.5)
          margin-right: 1rem
          width: 1rem
          height: 1rem
          margin-top: 1rem
  &.isTeam
    & > p
      width: 100%
      margin-top: 1rem
    & > div
      flex-flow: row wrap
      p
        width: 48%
        margin: 0 1%
        label
          min-height: 58px
        &:last-child
          width: 100%
          label
            min-height: auto
            margin-top:  0.25rem
    &.isLeader
      & > div
        p
          width: 98%


@media (max-height: 650px)
.cb-inner
  width: 100%
  max-width: 98%

  & > div
    flex-flow: row wrap
    p
      width: 48%
      margin: 0 1%
      display: flex
      flex-flow: column
      align-items: flex-start
      &:last-child
        label
          margin-top:  1%

  input
      padding: .75rem
  &.isTeam
    & > p
        width: 100%
        margin-top: 5.5em
    & > div
      p
        label
          min-height: auto
          margin-top: 10px
    input
      padding: .5rem
    footer
      button
        padding: 0.5rem 0.25rem 0.45rem 0.25rem
        height: 40px
  &.isLeader
    div
      p:first-child
        margin-top: 4%
.team-list
    h2
      // margin-top: 40px
      font-size: 1.4rem
    ul li
      font-size: 1.2rem
    button
      margin-top: 4%
      width: 60%
      background: none
      color: white
      height: 38px
      padding: .35rem .25rem .5rem
.confirmation
  h2
    font-size: 1.5rem
    margin-top: 50px
    margin-bottom: 10px
    text-align: left
  ul
    margin-bottom: 1.75rem
  button
    &.primary
      height: 50px
      margin-top: 0px
      padding: .45rem .25rem .5rem
    &.secondary
      font-size: 1rem
      height: 35px
      padding: .35rem .25rem .3rem
      width: 150px
footer
  margin-top: -1rem
</style>

