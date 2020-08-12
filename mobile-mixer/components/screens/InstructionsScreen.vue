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
            this.$refs.overlay.header = "HOW TO PLAY"
             this.$refs.overlay.response = "Choose the card with the correct response. If you get a question wrong – the answers will reshuffle before you can guess again. Make it to the end without any mistakes to earn 300 Miles!";
        },
        data(){
            return{
                isHidden:true,
            }
        },
        methods:{
            nextState(){
                this.$refs.overlay.exiting = true;
                setTimeout(() => {
                    this.$parent.changeState('game');
                }, 800);
            }
        },
        
    }
</script>