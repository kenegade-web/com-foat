<template lang='pug'>
.intro-module
    header
        h2 {{data.header}}
        h1 10G Spin
    section(v-if='!howto')
        header
        section
            p(v-html="data.copy")
        footer
            button.primary(@click='handleView') {{data.button}}
    section(v-else)
        .how-to.flex.flex-col(v-if='showForm')
            ul.font-normal.list-disc.text-2xl.text-left
                li.ml-10.mb-4 Play <strong>Xfinity 10G Spin</strong> for a chance to win a $10 gift card of your choice.
                li.ml-10 Get the most right in the shortest time to earn the top spot on the Wall of Fame!
            ModulesForm
        .flex(v-else)
            div
                p {{data.form.confirmation.header}}
                p.mb-8 {{data.form.confirmation.copy}}
                button.primary(@click='handleStart') {{data.form.confirmation.button}}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'introData' }), ...mapState(['view', 'howto', 'showForm']) },
    methods: {
        handleView() {
            this.$store.commit('handleView')
        },
        handleStart() {
            this.$store.commit('handleStart')
        },
    },
}
</script>

<style lang='sass' scoped>
.intro-module
    @include flex-center-fill
    margin-right: -20%
    flex-flow: column
    color: white
    z-index: 5
    section
        max-width: 80%
        margin-right: -10%

</style>
