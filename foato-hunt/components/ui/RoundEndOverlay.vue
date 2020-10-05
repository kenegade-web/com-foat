<template>

    <div
      class="mt-12 absolute bg-gray-800 border-8 border-green-600 circle flex lg:py-4 my-auto rounded-full text-white animated zoomInDown" :class="{'border-green-600':this.success, 'border-red-600':!this.success}"
    >
        <div class="text-block mx-auto text-white my-auto lg:pt-1 leading-none uppercase text-center">
          <span v-if="success">Round<br>Complete</span>
          <span v-else>Time's<br>Up!</span>
        </div>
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
