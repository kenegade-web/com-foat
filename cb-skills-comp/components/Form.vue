<template lang="pug">
.form-module
    .enter
        header
            //- img.cb-logo(src="cb-flag-lockup.svg")
        section
            .modal#formModal
                header(v-if='!formResponse')
                    h1(v-html='data.title')
                header(v-else)
                    h1(v-html='data.endTitle')
                section
                    p(v-html='data.copy' v-if='!formResponse')
                    .form.mt-3
                        p(v-if='!formResponse')
                            label(for='display_name')
                                span *
                                | Name to Display on Leaderboard
                            input(type='text' name="display_name" v-model='entry.display_name' placeholder="Name to Display")
                        p.flex.name-section(v-if='!formResponse')
                            span.name
                                label(for='first_name')
                                    span *
                                    | First Name
                                input(type='text' name="first_name" v-model='entry.first_name' placeholder="First")
                            span.name
                                label(for='first_name')
                                    span *
                                    | Last Name
                                input(type='text' name="last_name" v-model='entry.last_name' placeholder="Last")
                        p(v-if='!formResponse')
                            label(for='email')
                                span *
                                | Email
                            input(type='email' name="email" v-model='entry.email' placeholder="Email")
                        p.flex.checkbox.mt-3(v-if='!formResponse')
                            input(type='checkbox' name="marketing" v-model='entry.marketing')
                            label.mb-0.pb-0.leading-5(for='marketing')
                                span
                                    | By providing my email address and checking the box, I agree to receive promotional emails from Comcast Business. Comcast Business’s privacy is available <a href="https://www.xfinity.com/privacy/policy" target="_blank">here</a>. I understand that I can opt out at any time.
                        p.errors.text-sm.float-left.pl-3.w-full(v-if="this.errors.length") Please correct the following error(s):
                            ul
                                li(v-for="error in errors") {{ error }}
                        .response(v-else)
                            img.max-h-64.mx-auto.pb-2(:src='data.image')
                            //- p.form-response(v-html='formResponse')
                footer
                    button.primary(v-if='!formResponse' @click='checkForm') Submit
                    button.primary(v-else @click='handleView()' ) Let's Grab a Club
        footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'formData' }),
        ...mapState(['view', 'formResponse']),
    },
    data() {
        return {
            errors: [],
            entry: {
                display_name: 'Kenegade',
                first_name: 'Ken',
                last_name: 'Hall',
                email: 'kenegade@gmail.com',
                marketing: true,
            },
        }
    },
    methods: {
        handleView() {
            this.$store.commit('handleView')
            this.$store.commit('handleFreeze', { val: true, time: 1500 })
        },
        checkForm(e) {
            this.errors = []

            if (!this.entry.display_name) {
                this.errors.push('Name required.')
            }
            if (!this.entry.email) {
                this.errors.push('Valid Comcast email required.')
            } else if (!this.validEmail(this.entry.email)) {
                this.errors.push('Valid Comcast email required.')
            }

            if (!this.errors.length) {
                this.$store.commit('setUser', this.entry)
            }

            e.preventDefault()
        },
        validEmail() {
            var re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            return re.test(this.entry.email)
        },
    },
}
</script>

<style lang="sass" scoped>
.form-module
    display: flex
    justify-content: center
    position: relative
    width: 100%
    z-index: 1
    .enter
        display: grid
        grid-template-rows: 0.5fr 4fr 0.5fr
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        header
            position: relative
            min-height: 110px
            background: linear-gradient(180deg, rgba(0, 0, 0, 0.5411764706), transparent)
            .cb-logo
                top: 3.6rem
                width: 30%
                min-width: 300px
                max-width: 350px
                position: absolute
        section
            .modal
                display: grid
                grid-template-rows: 0.5fr auto 1.5fr
                width: 100%
                height: auto
                color: $cb-white
                opacity: 1 //
                // translate: 0 50% //
                background: $cb-dark
                min-height: 30vh
                header, section, footer
                    @include flex-center
                    flex-direction: column
                header
                    padding: 2% 0 0 0
                    background: linear-gradient(180deg, #0000008a, transparent)
                    h1
                        @include x-font-bold
                        font-size: 3rem
                        font-weight: 500
                        text-transform: uppercase
                section
                    @include max
                    @include x-font
                    font-size: 1.4rem
                    font-weight: 300
                    margin: auto
                    p
                        width: 80%
                        margin: auto
                    h2
                        @include x-font
                        max-width: 800px
                        color: $cb-white
                        font-size: 1.3rem
                        line-height: 1.25
                        margin-bottom: 2rem
                    .form
                        display: flex
                        flex-flow: column
                        justify-content: center
                        width: 100%
                        max-width: 80%
                        p.name-section
                            display: flex
                            justify-content: space-between
                            span.name
                                width:48%
                        input, label
                            display: flex
                            font-size: 80%
                            font-weight: 300
                            text-align: left
                            padding: 0.5rem .5rem 0
                            span
                                font-size: 90%
                                text-align: left
                        input
                            border-radius: 2px
                            padding: .45rem .45rem .3rem
                            margin-bottom: 1em
                            border: 2px solid $cb-white
                            background: rgb(0 0 0 / 25%)
                            width: 100%
                            margin: auto auto 2%
                            font-size: 100%
                            font-weight: 300
                            &:focus-visible
                                outline-color: green
                                outline-style: solid
                            &[type="checkbox"]
                                width: 10%
                                height: 20px
                                margin: 20px 0
                        button
                            margin: 2rem auto
                        .response
                            p
                                line-height: 1.1
                        p.errors
                            color: $cb-secondary
                footer
                    width: 100%
                    button
                        max-width: 350px
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .form-module
        .enter
            header
                .cb-logo
                    width: 80%
                    max-width: 500px
        #formModal
            grid-template-rows: .5fr auto 1fr
            header
                padding: 1% 0 0 0
                h1
                    font-size: 2.5rem
</style>
