<template>
<div :class="{'hidden': isHidden, 'bounceOutLeft': exiting, 'bounceInRight':entering, 'zoomIn':enteringResponse}" class="absolute animated bounceInRight flex justify-center h-screen mx-auto z-50 w-full">
    <div class="mx-auto my-auto px-6 text-center text-white w-4/5 z-30">
        <img src="imgs/workday-dash-logo.svg" class="mx-auto mb-12 w-full" style="max-width:530px" alt="check">
        <h1 class=" text-4xl lg:text-5xl  my-auto uppercase xfinity-brown-bold" v-html="header"></h1>
        <p class="leading-relaxed lg:px-12 max-w-4xl mx-auto my-auto text-2xl xfinity-brown mb-10" v-html="response"></p>
        <div class="pill-button w-1/4 bg-white text-blue-700 hover:text-white mx-auto mt-4 lg:mt-6 uppercase hover:bg-blue-700 text-1xl py-3"  @click="buttonClicked">NEXT</div>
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
                exiting:false,
                entering:true,
                enteringResponse:false,
                header:'',
                response:'Navigating the workplace can be tough - Workday can help. Complete each maze while avoiding the black holes to earn 300 miles.',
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
                    this.$emit('overlay-clicked')
                }, 1000);
                //this.$parent.$parent.$refs.audioModule.playAudio('click');
            },
            showOverlay(){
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