<template lang="pug">
include ../../assets/pug/index
.hoop-over (v-if='!summary')
    +hoopOver
</template>
<script>
    import { mapState } from 'vuex';
    export default {
        computed: {
            ...mapState([
                'summary',
            ])
        },
    };
</script>
<style lang="sass">
.hoop-over
    position: absolute
    display: flex
    justify-content: center
    width: 100%
    height: 100%
    z-index: 1000
</style>
