<template>

    <div v-bind:class="{ hidden:  isHidden }"  class="relative flex-wrap flex h-full mx-auto w-full">
        <UiOverlay ref="overlay" @overlay-clicked="nextState"></UiOverlay>
        <!-- <div v-if="this.$parent.points <= 3000"  class="px-20 lg:text-2xl text-1xl max-w-3xl w-full text-center text-white  mt-4 lg:w-10/12 mx-auto">
            Well there you go. You unmixed <span class="font-bold">{{ this.$parent.points/300 }}</span> voice commands and earned {{ $numberFormat.commatize(this.$parent.points) }}.  That earned you <strong>{{ this.$parent.achievement }} Miles</strong>. But I bet you've got another try in you.  Why not give it another shot? 
                <br> 
        </div>        

        <div v-else-if="this.$parent.points >= 6000" class="px-20 lg:text-2xl text-1xl max-w-3xl w-full text-center text-white  mt-4 lg:w-10/12 mx-auto">
            You did it. You unmixed <span class="font-bold">{{ this.$parent.points/300 }}</span> voice commands and earned {{ $numberFormat.commatize(this.$parent.points) }}.  <span v-if="this.$parent.bonusPoints > 0"> Plus, you got a time bonus of {{ $numberFormat.commatize(this.$parent.bonusPoints) }} for a grand total of <strong>{{ $numberFormat.commatize(this.$parent.totalPoints) }} points</strong>!</span>  That earned you <strong>{{ this.$parent.achievement }} Miles</strong>.
                <br>
        </div>
        <div v-else class="px-20 lg:text-2xl text-1xl max-w-3xl w-full text-center text-white  mt-4 lg:w-10/12 mx-auto">
            Hey not bad! You unmixed <span class="font-bold">{{ this.$parent.points/300 }}</span> voice commands and earned {{ $numberFormat.commatize(this.$parent.points) }}.  That earned you <strong>{{ this.$parent.achievement }} Miles</strong>. But if you want the ultimate miles, you gotta go faster and get 20 puzzles solved.
                <br> <br>We believe in a lot of things and one of them is you! 
        </div>
        
        <div v-bind:class="{ hidden: this.$parent.points >= 6000 }" class="w-full mt-6 flex justify-center">
            <button @click="changeState('game')" class='pill-button  minion-bg-blue mb-3'>
                TRY AGAIN   
            </button>
        </div>
        <div v-bind:class="{ hidden: this.$parent.points < 6000 }" class="w-full mt-6 flex justify-center">
            <button @click="changeState('reset')" class='pill-button  minion-bg-blue mb-3'>
                PLAY AGAIN   
            </button>
        </div> -->
    </div> 
</template>

<script>
    export default {
        mounted() {
            console.log('Component mounted.');
            this.$refs.overlay.isHidden = false;
            this.$refs.overlay.response = this.resultResponse;
            this.$refs.overlay.header = this.resultHeader;
        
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
