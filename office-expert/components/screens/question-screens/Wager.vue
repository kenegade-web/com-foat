<template>
    <div class="">
        <div v-bind:class="{ hidden: !isWager}" class="bg-cover lg:px-20 w-full h-full mx-auto flex flex-col absolute top-0 left-0 z-10">
            <div class=" px-10 mx-auto w-full h-full flex flex-col my-auto rounded-lg lg:px-20" style="max-height: 450px;">
                    <div class= "w-1/2 mt-12 -mb-12 mx-auto bg-black  py-2 rounded-2xl z-20">
                        <img  v-if="renderedCategory == 'flex'" class="mx-auto z-20 py-2" style="max-width:350px;" src="imgs/titles/xfinity.png">
                        <img  v-if="renderedCategory == 'stream'" class="w-2/5 mx-auto z-20" style="" src="imgs/titles/xfinity-stream.png">
                    </div>
                <div class="flex flex-wrap justify-center mx-auto lg:py-5 py-2 bg-white bg-opacity-50" style="border-radius:10px;">
                    <div class="w-3/4 mt-16">
                        <h1 class="text-1xl lg:text-2xl text-black text-center mx-auto font-bold">
                            <span v-if="renderedCategory == 'flex'">
                                You found the Flex BONUS POINTS!
                            </span>
                            <span v-if="renderedCategory == 'office'">
                                You found the BONUS POINTS!
                            </span>
                            <span v-if="renderedCategory == 'x1'">
                                You found the Trolls BONUS POINTS!
                            </span>
                        </h1>
                        <p class="lg:text-1xl text-center leading-normal mt-2 text-black  mx-auto">
                            <span v-if="renderedCategory == 'flex'">
                                Time for a boost! Enter your bonus below (up to {{ wagerablePoints }}). Don’t get greedy! If you answer incorrectly those points are as gone as the days of limited entertainment options.
                            </span>
                            <span v-if="renderedCategory == 'x1'">
                                Want bonus points? Just tell us how many (up to {{ wagerablePoints }}). Be careful! An incorrect answer will make those points disappear faster than a troll who meets a Bergen.
                            </span>
                        </p>
                        <div class="w-full mx-auto text-black text-center relative">
                            <h4 class="mt-4 text-2xl text-gray-800">ENTER POINTS</h4>
                            <input v-model="wager"  type="number" min="0" ref="wagerInput" v-on:keydown="checkInput" :max="wagerablePoints" class="block border font-bold mb-2 mt-1 mx-auto pb-1 pt-1 px-5 rounded shadow text-2xl text-center text-gray-800 w-60" />
                            <div class="text-red-800 w-4/5 lg:w-3/5 mx-auto rounded" v-if="showError">Sorry, you can only wager up to  {{ wagerablePoints }} points.</div>
                        </div>

                        <div class="flex justify-around mx-auto w-full">
                            <button @click="setWager" class="mt-4 pill-button bg-orange hover:bg-light-orange">SUBMIT</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div v-bind:class="{ hidden: isWager || isAnswer}" class="left-0 h-full w-full mx-auto flex flex-col bg-center bg-no-repeat" >
            <h1 class="font-bold font-sanvito text-black px-5 text-3xl lg:text-5xl mx-auto">{{ renderedPoints }} POINTS</h1>
            <div class="flex flex-wrap my-auto w-3/4 mx-auto">
                <div class=" bg-white bg-opacity-50" style="border-radius:10px;">
                    <div v-html="renderedQuestion" class="w-3/5 leading-snug mt-8 text-1xl lg:text-2xl text-black text-center mx-auto mb-8"></div>
                    <div class="flex justify-center mt-5 mx-auto pb-12" v-if="questionChosen" style="align-items:baseline;">
                         <button  v-for="(item, index) in renderedOptions" :key="item.name" class="text-center mx-2 animated flipInX" v-bind:class="{ 'mx-10': !options4, 'mx-2': options4 }" @click="onWagerClicked" :data-index="index">
                            <div ref="icon" v-bind:style="{ 'background-image': 'url(imgs/questions/'+ item[0] + '.png)' }"  class="w-24 h-24 lg:w-36 lg:h-36 bg-center bg-cover mx-auto mb-2"></div>
                            <div class="text-1xl lg:text-2xl text-black w-25 leading-none" v-html="item[1]"></div>
                        </button>
                    </div>
                </div>
                <!-- <div v-html="renderedQuestion" class="leading-snug mt-8 text-1xl lg:text-2xl text-blue w-10/12 text-center mx-auto"></div>
                <div class="flex justify-center mt-5 mx-auto" v-if="questionChosen">
                    <button  v-for="(item, index) in renderedOptions" :key="item.name" class="text-center mx-2 animated flipInX" v-bind:class="{ 'mx-10': !options4, 'mx-2': options4 }" @click="onWagerClicked" :data-index="index">
                        <div v-bind:style="{ 'background-image': 'url(imgs/questions/'+ item[0] + '.png)' }"  class="w-24 h-24 lg:w-36 lg:h-36 bg-center bg-cover mx-auto mb-2" ref="icon"></div>
                        <div class="text-1xl lg:text-2xl text-blue w-25 leading-none" v-html="item[1]"></div>
                    </button>
                </div> -->
            </div>

        </div>
       
       <div v-bind:class="{hidden: !isAnswer}" class="bg-cover py-10 lg:py-0 px-6 lg:px-20 w-full h-full mx-auto flex flex-col absolute top-0 left-0 z-10">
            
            
            
            <div class=" px-10 mx-auto w-full h-full flex flex-col my-auto rounded-lg lg:px-20" style="max-height: 450px;">
                    <div class= "w-1/2 mt-12 -mb-12 mx-auto bg-black  py-2 rounded-2xl z-20">
                        <img   v-if="isCorrect" class="mx-auto z-20 py-2 rounded-full bg-green" style="max-width:350px;" src="imgs/checkmark.svg">
                        <img  v-if="isIncorrect" class="w-2/5 mx-auto z-20" style="" src="imgs/titles/xfinity-stream.png">
                    </div>
                <div class="flex flex-wrap justify-center mx-auto lg:py-5 py-2 bg-white bg-opacity-50" style="border-radius:10px;">
                    <div class="w-3/4 mt-16">
                        <h1 class="text-2xl lg:text-3xl text-black text-center mx-auto font-bold">
                            <span v-if="isCorrect">You Know Your Stuff!</span>
                            <span v-if="isIncorrect">You Lost Your Points!</span>
                        </h1>
                        <p class="lg:text-1xl text-center leading-normal mt-2 text-black  mx-auto">
                            <span v-if="renderedCategory == 'flex'">
                                Time for a boost! Enter your bonus below (up to {{ wagerablePoints }}). Don’t get greedy! If you answer incorrectly those points are as gone as the days of limited entertainment options.
                            </span>
                            <span v-if="renderedCategory == 'x1'">
                                Want bonus points? Just tell us how many (up to {{ wagerablePoints }}). Be careful! An incorrect answer will make those points disappear faster than a troll who meets a Bergen.
                            </span>
                        </p>
                        <div class="w-full mx-auto text-black text-center relative">
                            <h4 class="mt-4 text-2xl text-gray-800">ENTER POINTS</h4>
                            <input v-model="wager"  type="number" min="0" ref="wagerInput" v-on:keydown="checkInput" :max="wagerablePoints" class="block border font-bold mb-2 mt-1 mx-auto pb-1 pt-1 px-5 rounded shadow text-2xl text-center text-gray-800 w-60" />
                            <div class="text-red-800 w-4/5 lg:w-3/5 mx-auto rounded" v-if="showError">Sorry, you can only wager up to  {{ wagerablePoints }} points.</div>
                        </div>

                        <div class="flex justify-around mx-auto w-full">
                            <button @click="setWager" class="mt-4 pill-button bg-orange hover:bg-light-orange">SUBMIT</button>
                        </div>
                    </div>
                </div>
            </div>




           
            <div class="w-5/6 px-10 mx-auto w-full h-full flex my-auto rounded-lg lg:px-20" style="max-height: 450px; max-width: 900px;">
                <div class="flex flex-wrap mx-auto lg:py-5 py-2" style="align-items:baseline;">
                      <h1 class="text-2xl lg:text-3xl text-black text-center mx-auto font-bold">
                        <span v-if="isCorrect">You Know Your Stuff!</span>
                        <span v-if="isIncorrect">You Lost Your Points!</span>
                    </h1>
                    
                    <p class="w-full text-1xl lg:text-2xl text-center leading-normal mt-2 text-black  mx-auto">
                        <span v-if="isCorrect">
                            You chose the right answer and gained {{ wager }} points! Keep going. At this rate you’re bound to earn all those miles.
                        </span>
                        <span v-if="isIncorrect">
                            Oh no! You chose the wrong answer and lost {{ wager }} points! Shake it off. You have what it takes to finish the game strong. Keep going.
                        </span>
                    </p>
                      <div class="flex justify-around mx-auto w-full">
                        <button @click="nextClicked" class="trailer pill-button bg-black">PLAY ON</button>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
    export default {
        name:"Wager",
        props: {      
            renderedQuestion: String,
            renderedOptions: Array,
            renderedPoints: Number,
            renderedCorrect: Number,
            renderedCategory: String,
        },
        mounted() {

        },
        data(){
            return {
                isWager:true,
                wager:'',
                questionChosen:false,
                showError:false,
                theError:"",
                assessmentHeadline: "Well Done!",
                isAnswer:false,
                isCorrect:false,
                isIncorrect:false,
                letterKeyCodes:[69, 107, 188, 109, 190],
            }
        },
        computed:{
           wagerablePoints: function(){
                if (this.$parent.$parent.$parent.totalPoints < 15){
                    return 15;
                } else if (this.$parent.$parent.$parent.totalPoints > 100) {
                    return 100;
                } else {
                    return this.$parent.$parent.$parent.totalPoints;
                }
            },
            categoryLogo: function(){
                return "imgs/questions/"+this.renderedCategory+"-bonus.png";
            },
            wagerBg:function(){
                return "url('imgs/questions/"+this.renderedCategory+"-bg.jpg')";
            },
            options4:function(){
                if(this.renderedOptions.length > 2){
                    return true;
                } else {
                    return false;
                }
            }

        },
        methods:{
            setWager(){
                this.$parent.$parent.$parent.$refs.audio.playAudio('button_click');
                if(this.wager>this.wagerablePoints){
                    this.showError = true;
                    this.theError = "Sorry, you can only wager up to "+  this.wagerablePoints + " points.";
                    this.wager = this.wagerablePoints;
                } else if(this.wager<0){ 
                    this.showError = true;
                    this.theError = "Really? Wagering negative points? Interesting.  Let's make that "+this.wager+" a 0.";
                    this.wager = 0;
                } else {
                    if(this.wager == ''){
                        this.wager = 0;
                    }
                     this.isWager = false; 
                     this.$parent.points = parseFloat(this.wager);
                }
            },
            onWagerClicked(event){
                 this.showCorrect(event.currentTarget.dataset.index);
                if(event.currentTarget.dataset.index == this.$parent.correctAnswer){
                    this.$parent.$parent.$parent.$refs.audio.playAudio('trill_up');
                    this.isCorrect = true;
                    this.$parent.$parent.$parent.numCorrect++;
                }  else {
                    this.$parent.$parent.$parent.$refs.audio.playAudio('fail_1');
                    this.isIncorrect = true;
                    //this.points = parseFloat(-this.points);
                   // this.$emit('answerClick', 'wrong', 0);
                }
                ///SET GA DATA ON TRIVIA PAGE
                this.$parent.$parent.$parent.gaData.response = this.renderedOptions[event.currentTarget.dataset.index][1];
                
                ///SEND GA DATA ON TRIVIA PAGE
                this.$parent.$parent.$parent.pushGa();
            },
            nextClicked(event){
                // this.$emit('answerClick', 'correct', this.points);
                this.$parent.$parent.$parent.$refs.audio.playAudio('button_click');
                if(this.isCorrect){
                    this.$parent.$emit('answerClick', 'correct', parseFloat(this.wager));
                } else {
                    this.$parent.$emit('answerClick', 'incorrect', parseFloat(-this.wager));
                }
                this.isWager = true;
                this.wager = '';
                this.showError = this.isCorrect = this.isIncorrect = this.isAnswer = false;
            },
            showCorrect(selection){

                let thisObj = this;
                var index = this.$parent.correctAnswer;
                
                this.$refs.icon[index].classList.add('correcthighlight','bounce');
                
                if(selection != this.$parent.correctAnswer){
                    this.$refs.icon[selection].classList.add('incorrecthighlight','animated','tada');
                    setTimeout(function(){ 
                        thisObj.$refs.icon[selection].classList.remove('incorrecthighlight','animated','tada');
                    }, 900);
                }

                setTimeout(function(){ 
                    thisObj.$refs.icon[index].classList.remove('correcthighlight','bounce');
                    thisObj.isAnswer = true;
                }, 900);
            },
            checkInput(e){
                    console.log(this.letterKeyCodes.indexOf(e.keyCode))
                    console.log(e.keyCode)
                if (this.letterKeyCodes.indexOf(e.keyCode)>=0) {
                console.log('badket'+e.keyCode)
                    e.preventDefault();
                }
            }
        },

    }
</script>
<style>
.correcthighlight{
    border: 3px solid #60f560;
    border-radius: 100%;
    box-shadow:0 0 10px #2ddc60;
}
</style>