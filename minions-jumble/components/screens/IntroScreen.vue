<template>


    <div :class="{ hidden: !isActive }"  class="relative flex-wrap flex h-full mx-auto w-full" style="">

        
        <div class="mx-auto relative mt-6 rounded-lg lg:px-5 lg:py-1 ">
            <img class="mx-auto lg:mt-5 w-1/2 lg:w-11/12" style="max-width: 900px;" src="imgs/jumble/titles/intro.png" />
        </div>

        <div class="lg:text-2xl text-1xl max-w-3xl text-center text-white  mt-4 lg:w-10/12 mx-auto">
             It looks like those mischievous Minions mixed up the Xfinity Voice Remote voice commands again! You can <strong>help by unscrambling as many <i>Multicultural Programming</i> voice commands as you can</strong> before your time runs out.
            <br>
            <br class="hidden lg:block">
            Get a high score to earn up to 300 Miles! 
        </div>
        
        <div class="w-full mt-auto flex justify-center">
            <button @click="changeState('instructions')" class='pill-button minion-bg-blue mb-3 my-auto'>
                PLAY THE GAME    
            </button>
        </div>
    </div> 

</template>

<script>
    export default {
        name:'IntroScreen',
        props:{
            currentUser:Object,
        },
        mounted() {
            console.log('Component mounted.')
        },
        data(){
            return{
                isActive: true,
            }
        },
        methods:{
            changeState(newState){
                this.$parent.$refs.audio.playAudio('click')
                this.$parent.changeState(newState);
            },
        }
    }
</script>
