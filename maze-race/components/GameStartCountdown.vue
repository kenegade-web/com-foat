<template>

    <div
      class="circle absolute  bg-black flex lg:py-4 rounded-full text-white vertical-center animated zoomInDown z-30" style="left:25%;"
    >
      <div class="text-12xl lg:text-10xl mx-auto text-white my-auto lg:pt-1 leading-relaxed text-center">{{seconds}}</div>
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
                    this.$emit('countdownEnd');
                }, 1000);
            }
        }

    }
</script>
<style lang="scss" scoped>
    // .text-block{
    //     font-size:7em;
    // }
    .circle{
        width:500px;
        height:500px;
    }
    @media screen and (max-height:600px) {
        .text-block{
            font-size:5em;
        }
        .circle{
            width:400px;
            height:400px;
        }
    }
    @media screen and (max-width:1024px) {
        .circle{
        width:260px;
        height:260px;
        }
    }
</style>
