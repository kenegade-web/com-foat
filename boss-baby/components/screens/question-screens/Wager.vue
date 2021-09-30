<template>
    <div class="">
        <div v-bind:class="{ hidden: !isWager}" class="bg-cover lg:px-20 w-full h-full mx-auto flex flex-col absolute top-0 left-0 z-10">
            <div class=" px-10 mx-auto w-full h-full flex flex-col my-auto rounded-lg lg:px-20" style="max-height: 450px;">
                <div class="z-20" v-if="renderedCategory == 'flex'">
                    <div class= "-mb-8 -mt-32 bg-black mx-auto rounded-2xl w-2/5 z-20 relative">
                        <img  class="mx-auto z-20 py-2" src="imgs/titles/xfinity.png">
                    </div>
                    <img src="imgs/questions/flex-bonus-header.png" class="-mb-24 mx-auto py-2 z-10" style="max-width: 420px;">
                </div>
                <div class="z-20" v-else-if="renderedCategory == 'peacock'">
                    <div class= "-mb-8 -mt-32 bg-black mx-auto rounded-2xl w-2/5 z-20 relative">
                        <img  class="mx-auto z-20 py-2" src="imgs/titles/peacock.png">
                    </div>
                    <img src="imgs/questions/peacock-bonus-header.png" class="-mb-24 mx-auto py-2 z-10" style="max-width: 420px;">
                </div>
                <div class="z-20" v-else-if="renderedCategory == 'x1'">
                    <div class= "-mb-8 -mt-32 bg-black mx-auto rounded-2xl w-2/5 z-20 relative">
                        <img  class="mx-auto z-20 py-2" src="imgs/titles/xfinity-x1.png">
                    </div>
                    <img src="imgs/questions/x1-bonus-header.png" class="-mb-24 mx-auto py-2 z-10" style="max-width: 420px;">
                </div>

                <div class="flex flex-wrap justify-center mx-auto lg:py-5 py-2 bg-white bg-opacity-50 px-16" style="border-radius:10px;">
                    <div class="mt-16">
                        <h1 class="text-1xl lg:text-2xl text-black text-center mx-auto font-bold">
                            <span v-if="renderedCategory == 'flex'">
                                You found the Flex BONUS POINTS!
                            </span>
                            <span v-if="renderedCategory == 'x1'">
                                You found X1 BONUS POINTS!
                            </span>
                            <span v-if="renderedCategory == 'peacock'">
                                You found the Peacock BONUS POINTS!
                            </span>
                        </h1>
                        <p class="lg:text-1xl text-center leading-normal mt-2 text-black  mx-auto">
                            <span v-if="renderedCategory == 'flex'">
                                This is so easy a baby could do it. Type how much you want to wager (up to {{wagerablePoints}}). Get it right and you get the points. Get it wrong, and you may want to cry when you lose all those points.
                            </span>
                            <span v-if="renderedCategory == 'x1'">
                                Enter how many points you want to wager (up to {{ wagerablePoints }}). Get the answer right, and you get the points. If you’re wrong, no points and you go to bed without dessert (just kidding about that second part).
                            </span>
                            <span v-if="renderedCategory == 'peacock'">
                                Enter how many points you want to wager (up to {{ wagerablePoints }}). Get the answer right, and you get the points. If you’re wrong, no points and you go to bed without dessert (just kidding about that second part).
                            </span>
                        </p>
                        <div class="w-full mx-auto text-black text-center relative">
                            <h4 class="mt-4 text-2xl text-gray-800">ENTER POINTS</h4>
                            <input v-model="wager"  type="number" min="0" ref="wagerInput" v-on:keydown="checkInput" :max="wagerablePoints" class="block border font-bold mb-2 mt-1 mx-auto pb-1 pt-1 px-5 rounded shadow text-2xl text-center text-gray-800 w-60" />
                            <div class="text-red-800 w-4/5 lg:w-3/5 mx-auto rounded" v-if="showError">Sorry, you can only wager up to  {{ wagerablePoints }} points.</div>
                        </div>

                        <div class="flex justify-around mx-auto w-full">
                            <button @click="setWager" class="mt-4 pill-button bg-yellow hover:bg-light-orange">SUBMIT</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div v-bind:class="{ hidden: isWager || isAnswer}" class="left-0 h-full w-full mx-auto flex flex-col bg-center bg-no-repeat" >
            <h1 class="font-bold font-sanvito text-black px-5 text-3xl lg:text-5xl mx-auto">{{ renderedPoints }} POINTS</h1>
            <div class="flex flex-wrap my-auto mx-auto">
                <div class=" bg-white bg-opacity-50" style="border-radius:10px;">
                    <div v-html="renderedQuestion" class="w-3/5 leading-snug mt-8 text-1xl lg:text-2xl text-black text-center mx-auto mb-8"></div>
                    <div class="flex justify-center mt-5 mx-auto pb-12" v-if="questionChosen" style="align-items:baseline;">
                         <button  v-for="(item, index) in renderedOptions" :key="index" class="text-center mx-2 animated flipInX" v-bind:class="{ 'mx-10': !options4, 'mx-2': options4 }" @click="onWagerClicked" :data-index="index">
                            <div ref="icon" v-bind:style="{ 'background-image': 'url(imgs/questions/'+ item[0] + '.png)' }"  class="bg-contain lg:bg-auto bg-black bg-center bg-no-repeat border-4 border-orange-500 h-24 lg:h-36 lg:w-36 mb-2 mx-auto rounded-full w-24"></div>
                            <div class="text-1xl text-black w-25 leading-none" v-html="item[1]"></div>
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
                    <div class="relative -mb-12 bg-black bg-white border-4 mt-12 mx-auto rounded-full z-30" style="top:-7px;">
                        <img   v-if="isCorrect" class="mx-auto z-20 rounded-full z-20" style="max-width:75px;" src="imgs/checkmark.svg">
                        <img  v-if="isIncorrect" class="mx-auto z-20 rounded-full z-20" style="max-width:75px;" src="imgs/xmark.svg">
                    </div>
                        <img src="imgs/pacifier.png" class="-mt-16 -mb-16 mx-auto z-20" style="max-width: 200px;">
                <div class="flex flex-wrap justify-center mx-auto lg:py-5 py-2 bg-white bg-opacity-50" style="border-radius:10px;">
                    <div class="w-3/4 mt-12">
                        <h1 class="text-2xl lg:text-3xl text-black text-center mx-auto font-bold">
                            <span v-if="isCorrect">You Know Your Stuff!</span>
                            <span v-if="isIncorrect">You Lost Your Points!</span>
                        </h1>
                        <p class="lg:text-1xl text-center leading-normal mt-2 text-black  mx-auto">
                             <span v-if="isCorrect">
                               <span v-if="renderedCategory == 'flex'">
                                    You chose the right answer and gained {{wager}} points! Are you sure you’re only in Pre-K? With a brain like yours, you’re going places.
                                </span>
                                <span v-if="renderedCategory == 'x1'">
                                    You chose the right answer and gained {{wager}} points! Looks like someone’s getting double dessert tonight.  
                                </span>
                                <span v-if="renderedCategory == 'peacock'">
                                    You chose the right answer and gained {{wager}} points! Way to stay on top of things.    
                                </span>
                            </span>
                            <span v-if="isIncorrect">
                                <span v-if="renderedCategory == 'flex'">
                                    You chose the right answer and gained {{wager}} points! But you’re still a boss in our eyes. Now go prove it!
                                </span>
                                <span v-if="renderedCategory == 'x1'">
                                    You chose the wrong answer and lost {{wager}} points! Keep playing … and we’ll slide a cookie under the door later.
                                </span>
                                <span v-if="renderedCategory == 'peacock'">
                                    You chose the wrong answer and lost {{wager}} points! No time for tears, though. Pick yourself up and get back at it!
                                </span>
                            </span>
                        </p>
                        <div class="flex justify-around mx-auto w-full my-6">
                            <button @click="nextClicked" class="mt-4 px-16 pill-button bg-yellow hover:bg-light-orange">PLAY ON</button>
                        </div>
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
                this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'buttonClick'})
                if(this.wager>this.wagerablePoints){
                    this.showError = true;
                    this.theError = "Sorry, you can only wager up to "+  this.wagerablePoints + " points.";
                    this.wager = this.wagerablePoints;
                } else if (this.wager<0){ 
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
                    this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'correct'})
                    this.isCorrect = true;
                    this.$parent.$parent.$parent.numCorrect++;
                }  else {
                    this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'incorrect_bonus'})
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
                this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'buttonClick'})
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
                    this.$refs.icon[selection].classList.add('incorrecthighlight','animated','jello');
                    this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'incorrect_bonus'})
                    setTimeout(function(){ 
                        thisObj.$refs.icon[selection].classList.remove('incorrecthighlight','animated','jello');
                    }, 900);
                } else {
                    this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'correct'})
                }

                setTimeout(function(){ 
                    thisObj.$refs.icon[index].classList.remove('correcthighlight','animated','bounce');
                    thisObj.isAnswer = true;
                }, 900);
            },
            checkInput(e){
                    console.log(this.letterKeyCodes.indexOf(e.keyCode))
                    console.log(e.keyCode)
                if (this.letterKeyCodes.indexOf(e.keyCode)>=0) {
                console.log('badkey'+e.keyCode)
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