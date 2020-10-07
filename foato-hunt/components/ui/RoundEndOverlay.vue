<template>

    <div
      class="vertical-center-w-footer absolute animated zoomInDown" 
    >
        <img src="/imgs/round_complete.png" alt="" v-if="success">
        <img src="/imgs/times_up.png" alt="" v-else>
    </div>
    
</template>

<script>
    export default {
        mounted(){
        },
        data () {
           return {
           }
        },
        computed:{
            success(){
                return this.$store.state.game.roundSuccess
            }
        },
        methods:{
        }
    }
</script>
<style lang="scss" scoped>
    .text-block{
        font-size:2em;
    }
    .circle{
        width:400px;
        height:400px;
    }
</style>
