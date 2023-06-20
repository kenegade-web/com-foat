<template lang='pug'>
.map-mini 
    include ../../assets/pug/index
    template(v-if='!mapIntro')
        +mapIntro
    template(v-else)
        +mapGame
</template>

<script>
import { all } from 'axios'
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'taskData' }), ...mapState(['current', 'mapIntro']),
    },
    mounted() {
        this.handleIntro()
    },
    watch: {
        mapIntro(val) {
            this.$nextTick(() => {
                val === true && this.handleClick()
            })
        }
    },
    methods: {
        handleIntro() {
            const map = this.$el.querySelector('#map')
            map.addEventListener('click', () => {
                this.$store.commit('setMapIntro')
            })
        },
        handleClick() {
            const all = this.$el.querySelectorAll('#map-game #areas g')
            all.forEach((item) => {
                item.addEventListener('click', (e) => {
                    e.currentTarget.classList.toggle('active')
                    this.$store.commit('handleMap', e)
                })
            })

        }
    },
}
</script>

<style lang='sass' scoped>
.map-mini
    position: relative
    width: 100%
    margin-top: -33px
</style>