<template>


     <div v-bind:class="{ hidden: !isActive }"  class="animated fadeIn relative flex-wrap flex h-full mx-auto w-full bg-cover px-6 lg:bg-contain bg-center bg-no-repeat py-12 " style="background-image: url(imgs/jumble/board-bg.png);">


        <div class="mx-auto relative mt-6 rounded-lg lg:px-5 lg:py-1 ">
            <img class="mx-auto lg:mt-5 w-3/4 lg:w-11/12" style="max-width: 900px;" src="imgs/jumble/titles/times-up.png" />
        </div>

        <div v-if="this.$parent.points <= 3000"  class="px-20 lg:text-2xl text-1xl max-w-3xl w-full text-center text-white  mt-4 lg:w-10/12 mx-auto">
            Well there you go. You unmixed <span class="font-bold">{{ this.$parent.points/300 }}</span> voice commands and scored {{ $numberFormat.commatize(this.$parent.points) }} points.  That earned you <strong>{{ this.$parent.achievement }} out of 300 Miles</strong>. But I bet you've got another try in you.  Why not give it another shot? 
                <br> 
        </div>        

        <div v-else-if="this.$parent.points >= 6000" class="px-20 lg:text-2xl text-1xl max-w-3xl w-full text-center text-white  mt-4 lg:w-10/12 mx-auto">
            You did it. You unmixed <span class="font-bold">{{ this.$parent.points/300 }}</span> voice commands and scored {{ $numberFormat.commatize(this.$parent.points) }} points.  <span v-if="this.$parent.bonusPoints > 0"> Plus, you got a time bonus of {{ $numberFormat.commatize(this.$parent.bonusPoints) }} for a grand total of <strong>{{ $numberFormat.commatize(this.$parent.totalPoints) }} points</strong>!</span>  That earned you <strong>{{ this.$parent.achievement }} out of 300 Miles</strong>.
                <br>
<!--                 <br> -->
                <!-- Check the score board. If you’re not on top, hurry back to try again. -->
        </div>
        <div v-else class="px-20 lg:text-2xl text-1xl max-w-3xl w-full text-center text-white  mt-4 lg:w-10/12 mx-auto">
            Hey not bad! You unmixed <span class="font-bold">{{ this.$parent.points/300 }}</span> voice commands and scored {{ $numberFormat.commatize(this.$parent.points) }} points.  That earned you <strong>{{ this.$parent.achievement }} out of 300 Miles</strong>. But if you want the ultimate miles, you gotta go faster and get 20 puzzles solved.
                <br> <br>We believe in a lot of things and one of them is you! 
        </div>
        
        <div v-bind:class="{ hidden: this.$parent.points >= 6000 }" class="w-full mt-6 flex justify-center">
            <button @click="changeState('game')" class='pill-button  minion-bg-blue mb-3'>
                TRY AGAIN   
            </button>
        </div>
        <div v-bind:class="{ hidden: this.$parent.points < 6000 }" class="w-full mt-6 flex justify-center">
            <button @click="changeState('game')" class='pill-button  minion-bg-blue mb-3'>
                PLAY AGAIN   
            </button>
        </div>

    </div> 


</template>

<script>
    export default {
        mounted() {
            console.log('Component mounted.')
        },
        data(){
            return{
                isActive: false,
            }
        },
        computed:{
            activeScreen(){

                if( this.$parent.points >= 50 && !this.$parent.secondEntry ){
                    return 'accomplished';
                }else if( this.$parent.points >= 50 && this.$parent.secondEntry ){
                    return 'complete';
                }else{
                    return 'failed';
                }

            }
        },
        methods:{
            changeState(newState){
                this.$parent.$refs.audio.playAudio('click')
                this.$parent.changeState(newState);
            },
            updateEntryScore(){
                var userEmail = this.$parent.user.empEmail;
                let thisObj = this;
                const url = '/form-update';
                axios.post(url, {
                    email: userEmail,
                    score: this.$parent.points,
                    time: this.$parent.timeRemaining
                }).then(function (response) {
                        console.log(response.data)
                        thisObj.changeState('confirmation')
                });
            }
        }
    }
</script>
