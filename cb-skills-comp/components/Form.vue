<template lang="pug">
.form-module
    .enter
        header
        section
            .modal#formModal(v-if='!formResponse')
                header(class="w-10/12 mx-auto")
                    h1(v-html='data.title')
                section(class="w-10/12 mx-auto" v-if='!formResponse')
                    p(v-html='data.copy')
                    .form.my-4
                        span.flex.name-section
                            p
                                label(for='display_name')
                                    span *
                                    | Name to Display on Leaderboard
                                input(type='text' name="display_name" v-model='entry.display_name' placeholder="Name to Display")
                            //- p.flex.name-section(v-if='!formResponse')
                            //-     span.name
                            //-         label(for='first_name')
                            //-             span *
                            //-             | First Name
                            //-         input(type='text' name="first_name" v-model='entry.first_name' placeholder="First")
                            //-     span.name
                            //-         label(for='first_name')
                            //-             span *
                            //-             | Last Name
                            //-         input(type='text' name="last_name" v-model='entry.last_name' placeholder="Last")
                            p
                                label(for='email')
                                    span *
                                    | Email
                                input(type='email' name="email" v-model='entry.email' placeholder="Email")
                        .rating.w-full.flex.justify-center
                            p How was your overall experience with the CB Skills Challenge?
                            StarRating( @rating-selected='setRating'
                                :increment='1'
                                :max-rating='5'
                                inactive-color='#616161'
                                active-color='#EEC140'
                                :star-size='44'
                                :show-rating='false'
                                v-model='entry.rating'
                            )
                        
                        p.errors.text-sm.float-left.pl-3.w-full(v-if="this.errors.length") Please correct the following error(s):
                            ul
                                li(v-for="error in errors") {{ error }}
                        .response(v-else)
                            p.form-response(v-html='formResponse')
                footer(class="w-10/12 mx-auto")
                    button(@click='checkForm') POST MY SCORE
                    p.mt-3
                        | By entering your email address and clicking “Post My Score”, you agree to receive marketing and sales emails from Comcast Business and PGA TOUR.  You agree to Comcast’s and PGA Tour’s respective privacy policies, available at: <a href="https://www.xfinity.com/privacy/policy" target="_blank">Comcast Privacy Policy</a> and <a href="https://www.pgatour.com/company/privacy-policy" target="_blank">PGA Privacy Policy</a>.
                    
            .modal.response(v-else)                
                header(class="w-10/12 mx-auto pb-4")
                    img.cb-logo(src="players_cb_lockup.png")
                section    
                    h3.text-center(v-html='data.endTitle')
                    p(v-html='data.endCopy')
                footer(class="w-10/12 mx-auto pb-4")
                    button.start(@click="handleView('leaderboard')" v-html='data.button1') 
                    button.restart(@click="handleRestart()" v-html='data.button2') 
                //- footer
                //-     button.primary(@click='handleView()') Let's Grab a Club
            .modal-bg.slide-in
        footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import StarRating from 'vue-star-rating'
export default {
    components: {
        StarRating
    },
    computed: {
        ...mapGetters({ data: 'formData' }),
        ...mapState(['view', 'formResponse', ]),
    },
    mounted() {
        setTimeout(() => {
             this.setModalBG()
       }, 1000);
        window.addEventListener('resize', () => {
                this.setModalBG()
        })
    },
    data() {
        return {
            errors: [],
            entry: {
                display_name: '',
                email: '',
                marketing: true,
                rating: 0,
            },
        }
    },
    methods: {
        handleRestart(val) {
            this.$store.commit('handleRestart')
        },
        handleView() {
            this.$store.commit('handleView', 'restart')
            this.$store.commit('handleFreeze', { val: true, time: 1500 })
        },
        checkForm(e) {
            this.errors = []

            if (!this.entry.display_name) {
                this.errors.push('Name required.')
            }
            if (!this.entry.email) {
                this.errors.push('Valid email required.')
            } else if (!this.validEmail(this.entry.email)) {
                this.errors.push('Valid email required.')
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
        setRating(val) {
            this.$store.commit('setRating', { version: 'after', rating: val })
        },
        setModalBG() {
            let box = document.querySelector('.modal')
            let init = box.getBoundingClientRect()
            this.modalSize.height = init.height + 'px' 
            console.log(this.modalSize.height)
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
        grid-template-rows: 0.5fr auto 0.5fr
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-start
        section
            .modal
                grid-template-rows: 0.25fr auto 0.5fr
            header, section
                @include flex-center
                flex-direction: column
            header
                h1
                    @include x-font
                    font-size: 2.5rem
                    font-weight: 500
                    color: $cb-primary
                    line-height: 1.15
                    margin:  1rem 0
            section
                @include x-font
                font-size: 1.4rem
                font-weight: 300
                margin: auto
                color: $cb-dark
                .form
                    display: flex
                    flex-flow: column
                    justify-content: center
                    width: 100%
                    p.name-section, span.name-section
                        display: flex
                        justify-content: space-around
                        p
                            width: 48%
                    label
                        display: flex
                        font-size: 80%
                        font-weight: 500
                        text-align: left
                        padding: 0.5rem .5rem 0
                        color: $cb-dark
                        span
                            font-size: 90%
                            text-align: left
                        &.disclaim
                            font-weight: 300
                    input
                        padding: 0.5rem
                        border-radius: 2px
                        margin-bottom: 1em
                        border: 2px solid $cb-white
                        background: whitesmoke
                        width: 100%
                        margin: auto auto 2%
                        &:focus-visible
                            outline-color: green
                            outline-style: solid
                        &[type="checkbox"]
                            width: 10%
                            height: 20px
                            margin: 20px 0
                    .rating
                        flex-direction: column
                        align-items: center
                        margin: 2rem auto
                        p
                            margin-bottom: 1rem
                    button
                        margin: 2rem auto
                    p.errors
                        color: red
                        padding-top: 1rem
            footer
                @include flex-center
                flex-direction: column
                button
                    max-width: 350px
                p
                    width: 95%
                    align-self: flex-start
                    font-size: 1rem
                    font-weight: 300
                    text-align: left
                    padding: 0.5rem .5rem 0
                    color: $cb-dark
        .modal.response
            @include flex-center
            flex-direction: column
            justify-content: flex-start
            header
                @include flex-center
                @include x-font
                img.cb-logo
                    width: 80%
                    max-width: 500px
                    margin: 0 auto
            section
                @include flex-center
                margin-top: 0rem
                margin-bottom: 4rem
                h3
                    color: $cb-primary
                    font-size: 2.85rem
                    font-weight: 300
                    line-height: 1.15
                    text-align: center
                    margin: 1rem 0
                p
                    color: $cb-black
                    font-size: 1.4rem
                    font-weight: 300
            footer
                flex-direction: row
                justify-content: center
                button
                    margin: 0 1rem
                    &.start
                        background: $cb-secondary
                        color: $cb-primary
                        &:hover
                            background: $cb-dark
                            color: $cb-white
                

        .modal-bg
            min-height: 550px
            height: auto
            left: 75px


@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .form-module
        grid-template-rows: .5fr 2fr .5fr
        .enter
            section
                .modal
                    grid-template-rows: 0.5fr auto 1fr
                    min-height: 60vh
                    width: 90vw
                    margin: auto
                    border-radius: 20px
                    header
                        img
                            width: 100%
                            max-width: 80vw
                        h1
                            font-size: 2.2rem
                            max-width: 100%
                    section
                        .form
                            span.name-section
                                flex-direction: column
                                margin: 2rem 0
                                p
                                    width: 100%
                    footer
                        display: flex
                        flex-direction: column-reverse
                        padding-bottom: 1rem
                        button
                            margin: 1rem
                            font-size: 2rem
                            height: 90px
                            max-width: 400px
            .modal.response
                grid-template-rows: 0.5fr auto 1fr
                min-height: 60vh
                width: 90vw
                margin: auto
                border-radius: 20px
                header
                    img.cb-logo
                        width: 100%
                        max-width: 80vw
                        margin: 0 auto
                footer
                    flex-direction: column
                    justify-content: center
                    button
                        margin: 1rem
                        &.start
                            background: $cb-secondary
                            color: $cb-primary
                            &:hover
                                background: $cb-dark
                                color: $cb-white
            .modal-bg
                display: none
</style>
