<template>
<div :class="{'hidden': isHidden, 'bounceOutLeft': exiting, 'bounceInRight':entering, 'zoomIn':enteringResponse}" class="xfinity-brown absolute animated bounceInRight flex justify-center h-screen mx-auto z-50 w-full">
    <div class="mx-auto my-auto px-6 text-center text-white w-4/5 z-30" v-if="overlayStage == 'intro'">
        <img src="imgs/workday-dash-logo.svg" class="mx-auto lg:mb-12 w-2/3 lg:w-full" style="max-width:530px" alt="check">
        <h1 class=" text-4xl lg:text-5xl  my-auto uppercase xfinity-brown-bold" v-html="header"></h1>
        <p class="leading-relaxed lg:px-12 max-w-4xl mx-auto my-auto text-2xl mb-10">Navigating the workplace can be tough &ndash; Workday can help. Complete each maze while avoiding the black holes to earn 300 miles.</p>
        <div class="pill-button w-1/4 bg-white text-blue-700 hover:text-white mx-auto mt-4 lg:mt-6 uppercase hover:bg-blue-700 text-1xl pt-2 pb-1"  @click="buttonClicked('instructions')">NEXT</div>
    </div>
    <div class="mx-auto my-auto px-6 text-center text-white lg:w-4/5 z-30" v-if="overlayStage == 'instructions'">
        <div class="">
            <div class="flex my-auto w-full justify-evenly">
                <div class="font-bold bold text-2xl lg:text-4xl my-2 text-center text-white">HOW TO PLAY</div>
            </div>
            <div class="flex justify-center text-white w-full" >
                <div class="flex my-auto w-full justify-evenly max-w-5xl">
                   <div class=" w-1/4 lg:pr-4"><img class="instructions mx-auto px-4 lg:px-0 w-full" style="max-width:300px;" src="imgs/instructions/how-to-workday-1.png" alt=""></div>
                   <div class="w-1/4 lg:pr-4"><img class="instructions mx-auto px-4 lg:px-0 w-full" style="max-width:300px;" src="imgs/instructions/how-to-workday-2.png" alt=""></div>
                   <div class="w-1/4 lg:pr-4"><img class="instructions mx-auto px-4 lg:px-0 w-full" style="max-width:300px;" src="imgs/instructions/how-to-workday-3.png" alt=""></div>
                   <div class="w-1/4 lg:pr-4 animated fadeInRight"><img class="instructions mx-auto px-4 lg:px-0 w-full" style="max-width:300px;" src="imgs/instructions/how-to-workday-4.png" alt=""></div>
                </div>
            </div>
        </div>
       <div class="pill-button w-1/4 bg-white text-blue-700 hover:text-white mx-auto mt-4 lg:mt-6 uppercase hover:bg-blue-700 text-1xl  pt-2 pb-1"  @click="buttonClicked('benefits')">NEXT</div>
    </div>
    <div class="mx-auto my-auto px-6 text-center text-white lg:w-4/5 z-30" v-if="overlayStage == 'benefits'">
        <div class="">
            <img src="imgs/workday-dash-logo.svg" class="mx-auto lg:mb-12 w-1/2 lg:w-full" style="max-width:530px" alt="check">
            <p class="text-left text-1xl lg:text-2xl leading-normal px-6 lg:px-12 max-w-4xl mx-auto my-auto  mb-2 ">From the moment you log in, Workday makes it easy to avoid black holes so you can get your work done and quickly find and use the information you need:</p>
            <ul class="list-disc list-inside px-12 lg:px-16 max-w-4xl mx-auto my-auto text-1xl lg:text-2xl lg:mb-10 text-left">
                <li>Access and own your personal information</li>
                <li>Own your career path and prepare for the future</li>
                <li>Get greater visibility into team structures</li>
                <li>Understand your pay in full</li>
            </ul>
        </div>
       <div class="pill-button w-1/4 bg-white text-blue-700 hover:text-white mx-auto mt-4 lg:mt-6 uppercase hover:bg-blue-700 text-1xl pt-2 pb-1"  @click="buttonClicked">I'M READY</div>
    </div>
    <div class="mx-auto my-auto px-6 text-center text-white w-4/5 z-30" v-if="overlayStage == 'roundEnd'">
        <img src="imgs/workday-dash-logo.svg" class="mx-auto lg:mb-12 w-2/3 lg:w-full" style="max-width:530px" alt="check">
        <div class="" v-if="gameStage == 2">
            <h1 class=" text-4xl lg:text-5xl  my-auto uppercase xfinity-brown-bold">Nice Work</h1>
            <p class="leading-relaxed lg:px-12 max-w-4xl mx-auto my-auto text-2xl mb-10">You completed the Round 1 and collected all the tokens.<br>Ready for round 2 in the Xfinity Store?</p>
        </div>
        <div class="" v-else>
            <h1 class=" text-4xl lg:text-5xl  my-auto uppercase xfinity-brown-bold">Great Job</h1>
            <p class="leading-relaxed lg:px-12 max-w-4xl mx-auto my-auto text-2xl mb-10">You completed the Round 2 and still have clocks to spare.<br>For the last round, we're heading out to the Tech Garage.  All set?</p>
        </div>
        <div class="pill-button w-1/4 bg-white text-blue-700 hover:text-white mx-auto mt-4 lg:mt-6 uppercase hover:bg-blue-700 text-1xl pt-2 pb-1"  @click="buttonClicked">LET'S GO</div>
    </div>
    <div class="mx-auto my-auto px-6 text-center text-white w-4/5 z-30" v-if="overlayStage == 'gameEnd'">
        <div class="" v-if="score >= 300">
                    <img src="imgs/workday-dash-logo.svg" class="mx-auto lg:mb-12 w-2/3 lg:w-full" style="max-width:530px" alt="check">
            <h1 class=" text-4xl lg:text-5xl  my-auto uppercase xfinity-brown-bold">Great Job!</h1>
            <p class="leading-relaxed lg:px-12 max-w-4xl mx-auto my-auto text-2xl mb-10">You completed all three puzzles without losing all your clocks and eliminated a bunch of black holes. Here are your well-deserved miles – all 300 of them!</p>
            <p class="leading-relaxed lg:px-12 max-w-4xl mx-auto my-auto text-2xl mb-10">Wanna play again just for fun?</p>
        </div>
        <div class="" v-else>
                    <img src="imgs/workday-dash-logo.svg" class="mx-auto lg:mb-12 w-2/3 lg:w-full" style="max-width:530px" alt="check">
            <h1 class=" text-4xl lg:text-5xl  my-auto uppercase xfinity-brown-bold">You Earned {{score}} out of 300 Miles</h1>
            <p class="leading-relaxed lg:px-12 max-w-4xl mx-auto my-auto text-2xl mb-10">Nice try! But you can get a higher score by avoiding more black holes and losing fewer clocks.</p>
        </div>
        <div class="pill-button w-1/4 bg-white text-blue-700 hover:text-white mx-auto mt-4 lg:mt-6 uppercase hover:bg-blue-700 text-1xl  pt-2 pb-1"  @click="buttonClicked('reset')">PLAY AGAIN</div>
    </div>
    <!-- <div class="absolute gradient-overlay h-full mx-auto w-full z-20" style="border-radius:17px;"></div>  -->
</div>
</template>


<script>
    import {gsap} from "gsap";
    export default {
        name:'Overlay',
        data(){
            return{
                isHidden:false,
                overlayStage:'intro',
                exiting:false,
                entering:true,
                enteringResponse:false,
                header:'',
                response:'',
                gameWin:false
            }
        },
        mounted(){
            console.log('overlay mounted')
        },
        computed:{
           gameStage(){
               return this.$parent.$refs.gameboard.gameStage
           },
           score(){
               return this.$parent.$refs.gameboard.score
           }
        },
        methods:{
            buttonClicked(next){
                this.$parent.playAudio('button_click')
                if(next==='instructions' || next ==='benefits'){
                    this.exiting = true
                    setTimeout(() => {
                        this.exiting = false
                        this.entering = true
                        this.overlayStage = next
                        this.$parent.playAudio('swoosh')
                    }, 1000);
                } else if (next==='reset'){
                    
                    this.$emit('reset');
                    this.exiting = true
                    setTimeout(() => {
                        this.overlayStage=''
                    }, 1000);
                }
                else if(this.gameStage == 1){
                    this.exiting = true
                    setTimeout(() => {
                        this.overlayStage=''
                        // this.isHidden = true
                        this.$emit('goGame', 'start')
                    }, 1000);
                } else {
                    this.exiting = true
                    setTimeout(() => {
                        this.overlayStage=''
                        // this.isHidden = true
                        this.$emit('goGame', 'next')
                    }, 1000);
                }
                //this.$parent.$parent.$refs.audioModule.playAudio('click');
            },
            showOverlay(payload){
                console.log('payload is '+ payload)
                if(payload == 'win'){
                    this.overlayStage = 'roundEnd'
                } else {
                    this.overlayStage = 'gameEnd'
                    xurealEX.gameEventOver(this.score, this.gameStage, 3);
                }
                this.exiting = false
                this.entering = true
            }
        }
    }
</script>

<style lang="scss" scoped>
    .gradient-overlay{
        background: linear-gradient(270deg, #2c63d8d9 0%, #5288f9de 100%);
        mix-blend-mode: multiply;
    }
    .min-height{
        min-height:400px;
    }
</style>