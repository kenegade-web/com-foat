<template lang='pug'>
.modal-module(:class='{ freeze }' :style='modalSize')
    header
        .close(@click='closeModal')
        h1 
    section
        p {{  current }}
    footer
        p
    .overlay(@click='closeModal')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['modalSize', 'modal', 'current', 'freeze']) },
    methods: {
        closeModal(e) {
            console.log(e)
            if (e.srcElement.className === 'overlay' || e.srcElement.className === 'close') {
                this.modal && this.$store.commit('handleModal')
            }
        }
    },
}
</script>

<style lang='sass' scoped>
.modal-module
    @include flex-center-absolute
    flex-flow: column wrap
    border-radius: 3rem
    background: transparentize($cb-primary, 0.03 )
    z-index: 100
    header, section, footer
        @include flex-center
        font-family: montserrat, sans-serif
        font-size: 1.35rem
        height: 33.333%
        width: 100%
        color: $cb-white
        z-index: 100
    header
        h1
            font-family: XReg, sans-serif
            font-size: 3.25rem
            color: $cb-secondary
        .close
            content: url(~/static/img/icon-close.svg)
            position: absolute
            width: 50px
            top: 20px 
            right: 20px
            cursor: pointer
    footer
        flex-flow: column
        .buttons
            width: 100%
            button
                margin: 1rem
    .overlay
        position: fixed
        width: 100%
        height: 100%
        z-index: 99
        cursor: pointer
</style>
