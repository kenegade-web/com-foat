<template>
    <div v-bind:class="{ hidden:  isHidden }"  class="relative flex-wrap flex h-full mx-auto w-full" style="">
        <UiOverlay ref="overlay" @overlay-clicked="nextState"></UiOverlay>
    </div> 
</template>

<script>
    export default {
        mounted() {
            console.log('Mounted ');
            this.$refs.overlay.isHidden = false;
             this.$refs.overlay.response = "Our By the Gig and Unlimited data plans ensure we can meet each customer’s specific needs. This game challenges you to think fast to identify which plan is the best choice for each customer situation.<br> <br>Don’t rush! Only a perfect score will earn you all 300 Miles.";
        },
        data(){
            return{
                isHidden:false,
            }
        },
        methods:{
            nextState(){
                this.$refs.overlay.exiting = true;
                setTimeout(() => {
                    this.$parent.changeState('instructions');
                            //   setTimeout(() => {
              this.$parent.$refs.audioModule.playAudio('swoosh');
        //   }, 200);
                }, 800);
            }
        },
        
    }
</script>
