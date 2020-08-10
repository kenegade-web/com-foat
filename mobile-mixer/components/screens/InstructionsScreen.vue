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
             this.$refs.overlay.response = "Click on the card with the correct response as fast as you can. If you wait – or get a question wrong – the answers will reshuffle before you can guess again.";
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