<template lang="pug">
  section.howto-module
    .instructions
      section
        .modal
          section
            .details
              .copy
                p
                button
              .copy
                p
                button
            .copy
              p
              button
            .copy
              p
              button
</template>
<script>
import { mapState, mapGetters } from 'vuex'

export default {
    props: {
        rank: {
            type: Number,
            required: true
        },
        medal: {
            type: String,
            required: true
        },
        name: {
            type: String,
            required: true
        },
        correct: {
            type: Number,
            required: true
        },
        football: {
            type: Number,
            required: true
        },
        archery: {
            type: Number,
            required: true
        },
        basketball: {
            type: Number,
            required: false
        },
        score: {
            type: Number,
            required: true
        }
    }
}
</script>
<style lang="sass" scoped>
</style>