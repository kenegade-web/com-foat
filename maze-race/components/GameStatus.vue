<template>
<div :class="{'hidden': isHidden, 'bounceOut': exiting, 'bounceIn':entering, 'zoomIn':enteringResponse}" class="absolute animated bounceInRight flex justify-center h-screen mx-auto z-50 w-full">
    <div class="bg-white mx-auto my-auto px-6  text-center text-white w-full lg:w-4/5 z-30" :class="{'rounded-full':roundEnd}" style="box-shadow:0 0 140px black;">
        <div class="lg:flex pt-6">
            <div class="w-1/4 my-auto mx-auto mb-2" v-if="!roundEnd">
                <img src="imgs/workday-icon-color.png" class="mx-auto w-full" alt="check" style="max-width:" >
            </div>
            <div class="w-full my-auto text-left text-black text-center"  v-if="roundEnd">
                <h2 class="text-2xl lg:text-4xl xfinity-brown-bold text-blue-700 uppercase pb-3">ROUND COMPLETE!</h2>
            </div>
            <div class="lg:w-3/4 my-auto text-left text-black text-center lg:text-left" v-else>
                <h2 class="text-1xl lg:text-2xl lg:pl-8 pr-4 xfinity-brown-bold" v-html="header"></h2>
                <p class="leading-relaxed lg:pl-8 pr-4 text-1xl xfinity-brown" v-html="bodycopy"></p>
            </div>
        </div>
        <!-- <div class="max-w-6xl mx-auto px-6 text-base text-white py-6 lg:text-2xl text-center"  v-if="roundEnd">
            <ul class="flex justify-evenly w-48 mx-auto">
             <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-700':(dot > 0)}"></li>
             <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-700':(dot > 1)}"></li>
             <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-700':(dot > 2)}"></li>
            </ul>
        </div> -->
        <div class="max-w-6xl mx-auto px-6 text-base text-white py-6 lg:text-2xl text-center" v-if="!roundEnd">
            <ul class="flex justify-evenly w-48 mx-auto">
            <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-700':(dot > 0)}"></li>
            <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-700':(dot > 1)}"></li>
            <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-700':(dot > 2)}"></li>
            <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-700':(dot > 3)}"></li>
            <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-700':(dot > 4)}"></li>
            <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-700':(dot > 5)}"></li>
            <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-700':(dot > 6)}"></li>
            </ul>
        </div>
        <!-- <div class="pill-button w-2/3 lg:w-1/4 bg-blue-700 text-white mt-4 mx-auto mb-8 uppercase hover:bg-blue-600 text-1xl py-2"  @click="exitStatus">NEXT</div> -->

    </div>
    <!-- <div class="absolute gradient-overlay h-full mx-auto w-full z-20" style="border-radius:17px;"></div>  -->
</div>
</template>


<script>
    export default {
        name:'GameStatus',
        async fetch() {
            this.interstitials = await fetch(
                'interstitials.json'
            ).then(res =>  res.json())
            this.$nextTick(()=>{
                this.setInterstitial()
            })
        },
        data(){
            return{
                isHidden:false,
                exiting:false,
                entering:true,
                enteringResponse:false,
                header:'',
                bodycopy:'',
                interstitials:{},
                interstitialIndex:0,
                dot:7,
                dotCycle:null,
                countdown:Object,
                roundEnd:false
            }
        },
        mounted(){
            
            },
        computed:{
            
            },
        methods:{
            exitStatus(){
                this.exiting = true
                this.roundEnd ? null : this.$parent.playAudio('music')
                clearInterval(this.countdown)
                setTimeout(() => {
                    this.$emit('statusClicked')
                    this.exiting = false
                    this.dot=7
                    this.roundEnd = false
                }, 1000);
                //this.$parent.$parent.$refs.audioModule.playAudio('click');
            },
            setTimer(){
                setTimeout(() => {
                    this.countdown = setInterval(this.dotCounter, 1000)
                }, 1000);
                this.exiting = false
                this.entering = true
            },
            setInterstitial(){
                this.interstitialIndex = Math.floor(Math.random() * this.interstitials.length)
                this.header = this.interstitials[this.interstitialIndex].header
                this.bodycopy = this.interstitials[this.interstitialIndex].bodycopy
            },
           dotCounter(){
               this.dot == 0 ? this.exitStatus() : this.dot--
           }
        }
    }
</script>

<style lang="scss" scoped>


     .min-height{
        min-height:400px;
    }

   
</style>