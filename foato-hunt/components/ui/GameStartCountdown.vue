<template>

    <div
      class="circle absolute my-auto bg-blue-500 flex lg:py-4 rounded-full text-white"
    >
      <div class="text-block mx-auto text-white my-auto lg:pt-1 leading-relaxed text-center">{{seconds}}</div>
    </div>
    
</template>

<script>
    export default {
        mounted(){
            this.timer = setInterval(() => {
                this.seconds--
                
                ;
            }, 1000);
        },
        data () {
           return {
                seconds:3,
                timer:Object
           }
        },
        watch:{
            seconds:function(val){
                val == 0 ? this.goGame() : null
            }
        },
        methods:{
            goGame(){
                clearInterval(this.timer); 
                this.seconds = 'GO!'
                setTimeout(() => {
                    this.$store.dispatch('game/startGame');
                }, 1000);
            }
        }

    }
</script>
<style lang="scss" scoped>
    .text-block{
        font-size:7em;
    }
    .circle{
        width:500px;
        height:500px;
    }
</style>
