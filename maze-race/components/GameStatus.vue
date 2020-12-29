<template>
<div :class="{'hidden': isHidden, 'bounceOut': exiting, 'bounceIn':entering, 'zoomIn':enteringResponse}" class="absolute animated bounceInRight flex justify-center h-screen mx-auto z-50 w-full">
    <div class="bg-white mx-auto my-auto px-6  text-center text-white w=-full lg:w-4/5 z-30" style="box-shadow:0 0 140px black;">
        <div class="lg:flex pt-6">
            <div class="w-1/4 my-auto mx-auto mb-2">
                <img src="imgs/workday-icon-color.png" class="mx-auto w-full" alt="check" style="max-width:">
            </div>
            <div class="lg:w-3/4 my-auto text-left text-black text-center lg:text-left">
                <h2 class="text-1xl lg:text-2xl lg:pl-8 pr-4 xfinity-brown-bold" v-html="header"></h2>
                <p class="leading-relaxed lg:pl-8 pr-4 text-1xl xfinity-brown" v-html="bodycopy"></p>
            </div>
        </div>
        <div class="pill-button w-2/3 lg:w-1/4 bg-blue-700 text-white mt-4 mx-auto mb-8 uppercase hover:bg-blue-600 text-1xl py-2"  @click="buttonClicked">NEXT</div>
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
                interstitialIndex:0
            }
        },
        mounted(){
           
        },
        computed:{
           
        },
        methods:{
            buttonClicked(){
                this.exiting = true
                setTimeout(() => {
                    this.$emit('statusClicked')
                    this.exiting = false
                }, 1000);
                //this.$parent.$parent.$refs.audioModule.playAudio('click');
            },
            showOverlay(){
                this.exiting = false
                this.entering = true
            },
            setInterstitial(){
                this.interstitialIndex = Math.floor(Math.random() * this.interstitials.length)
                this.header = this.interstitials[this.interstitialIndex].header
                this.bodycopy = this.interstitials[this.interstitialIndex].bodycopy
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