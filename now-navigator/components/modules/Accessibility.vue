<template lang='pug'>
div
    include ../../assets/pug/accessibility
    .accessibility-button(@click="toggleAccessibility")
        +svg-accessibility
    .accessiblity(:class="{'show' : this.accessibilityClicked}")
        //- button.closer(@click="toggleAccessibility") X
        span.inline-flex.items-center
            label(for="reduceAnimations" class="relative flex items-center p-3 rounded-full cursor-pointer" htmlFor="reduceAnimations")
                input(class="before:content[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-md border border-blue-gray-200 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity  hover:before:opacity-10" type="checkbox" id="reduceAnimations" v-model='reduceAnimations')
                span(class="absolute text-white transition-opacity opacity-0 pointer-events-none top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 peer-checked:opacity-100")
                    svg(xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" stroke="currentColor" stroke-width="1")
                        path(ath fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd")
            label(class="mt-px font-light text-gray-700 cursor-pointer select-none -ml-1" for="reduceAnimations") Reduce Animations
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view']) },
    data() {
        return {
            accessibilityClicked: false,
            reduceAnimations: false
        }
    },
    methods: {
        toggleAccessibility() {
            this.accessibilityClicked = !this.accessibilityClicked
        },
    },
    watch: {
        reduceAnimations(val) {
            this.$nextTick(() => {
                this.$store.commit('handleAccessibility', val)
                setTimeout(() => {
                    this.toggleAccessibility()
                }, 1000);
            });
        }
    }
}

</script>

<style lang='sass' scoped>
div
    @include flex-center-absolute
    position: absolute
    bottom: 15px
    left: 20px
    flex-direction: column
    flex-flow: column
    .accessibility-button
        background: white
        border-radius: 100%
        width: 61px
        height: 61px
        z-index: 1005
        position: absolute
        bottom: 18px
        left: -4px
        cursor: pointer
    &.accessiblity
        @include box-shadow
        justify-content: space-around
        transition: all 1s
        font-size: .25rem
        width: 0
        opacity: 0
        margin: auto
        background: white
        border-radius: 10px
        border: solid 1.5px $now-lightgreen
        height: 58px !important
        z-index: 1000
        span
            // margin-right: 10px
        &.show
            display: flex
            width: 260px
            opacity: 1
            font-size: 1.25rem
        p
            padding: .25rem 0
            color: $now-lightgreen
        input
            &:checked
                background: $now-lightgreen   
        button.closer
            position: absolute
            font-size: 1rem
            color: white
            line-height: 0
            width: 30px
            height: 30px
            top: -10px
            right: -10px
            padding-top: 10px
            padding-lefT: 10px
            border-radius: 100px
            border-width: 1.5px
            color: $now-lightgreen
            background: white
            &:hover
                color: gray

</style>
