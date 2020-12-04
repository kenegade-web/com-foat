<template>

    <div v-bind:class="{ hidden:  isHidden }"  class="relative flex-wrap flex h-full mx-auto w-full">
        <UiOverlay ref="overlay" @overlay-clicked="nextState"></UiOverlay>
    </div> 
</template>

<script>
    export default {
        mounted() {
            console.log('Component mounted.');
            this.$refs.overlay.isHidden = false;
            this.$refs.overlay.response = this.resultResponse;
            this.$refs.overlay.header = this.resultHeader;
                                this.$parent.$refs.audioModule.playAudio('swoosh');
        
        },
        data(){
            return{
                isHidden: true,
            }
        },
        computed:{
            resultResponse(){
                if(this.$parent.points == 300){
                    return "You solved all 15 puzzles without missing a beat. You’ve clearly mastered Xfinity Mobile and deserve all 300 Miles. <br> Enjoy basking in your superior mobile knowledge, and don’t forget to let people know all the benefits of choosing Xfinity Mobile.";
                } else {
                    return "Great work. Unfortunately, you didn’t solve each puzzle on the first try which means you didn’t earn all 300 Miles. But that’s okay. We’ve decided to give you another shot!<br>Play again to get a perfect score and earn your 300 Miles!";
                }
            },
            resultHeader(){
                if(this.$parent.points == 300){
                    return "YOU DID IT!";
                    } else {
                    return "YOU GOT " + this.$parent.points+" OUT OF 300 MILES";
                }
            }
        },
        watch: {
            resultResponse:function(value){
                this.$refs.overlay.response = this.resultResponse
            },
            resultHeader:function(value){
                this.$refs.overlay.header = this.resultHeader
            }
        },
         methods:{
            nextState(){
                this.$refs.overlay.exiting = true;
                setTimeout(() => {
                    this.$parent.changeState('reset');
                    this.$refs.overlay.exiting = false;
                }, 800);
            }
        },
    }
</script>
