<template>
<div :class="{'hidden': isHidden, 'bounceOutLeft': exiting, 'bounceInRight':entering, 'zoomIn':enteringResponse}" class="animated absolute flex justify-center min-height">
    <div class="my-auto z-30 text-white text-center  px-6">
        <img :src="icon" class="mx-auto h-12 lg:h-16 mb-2 lg:mb-4" alt="check">
        <h1 class=" text-4xl lg:text-5xl  my-auto uppercase xfinity-brown-bold" v-if="this.$parent.$parent.state !=='intro'" v-html="header"></h1>
        <p class="text-2xl my-auto xfinity-brown lg:px-12" v-html="response"></p>
        <div class="pill-button w-1/4 bg-white text-white mx-auto mt-4 lg:mt-6 uppercase hover:bg-blue-800" style="background:#1948ab;" @click="buttonClicked">{{buttonText}}</div>
    </div>
    <div class="absolute gradient-overlay h-full mx-auto w-full z-20" style="border-radius:17px;"></div> 
</div>
</template>


<script>
    import {gsap} from "gsap";
    export default {
        name:'Overlay',
        data(){
            return{
                isHidden:true,
                exiting:false,
                entering:true,
                enteringResponse:false,
                header:'Way to go!',
                response:'Jenny is unable to connect to WiFi to save on her data. Since she uses more than 10 GB each month, Unlimited is the best plan for her.',
            }
        },
        mounted(){
            setTimeout(() => {
                this.$parent.$parent.$refs.audioModule.playAudio('swoosh');
            }, 500);
        },
        computed:{
            buttonText(){
                switch(this.$parent.$parent.state){
                    case "game":
                        return 'NEXT';
                    break;
                    case "round2":
                        return 'BRING IT ON';
                    break;
                    case "round3":
                        return 'I\'m Ready';
                    break;
                    case "intro":
                        return 'I\'m Ready';
                    break;
                    
                    case "instructions":
                        return 'Start';
                    break;

                    case "results":
                        return 'Play Again';
                    break;
                }
            },
            icon(){
                switch(this.$parent.$parent.state){
                    case "game":
                    case "round2":
                    case "round3":
                        return 'imgs/results-icon-check.png';
                    break;
                    case "intro":
                        return 'imgs/title.svg';
                    break;
                    
                    case "instructions":
                        return 'imgs/how-to-play-icon.png';
                    break;

                    case "results":
                        return 'imgs/results-success-icon.png';
                    break;
                }
            }
        },
        methods:{
            buttonClicked(){
                this.$parent.$parent.$refs.audioModule.playAudio('click');
                this.$emit('overlay-clicked')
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