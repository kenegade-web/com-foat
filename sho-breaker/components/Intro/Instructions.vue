<template>
    <div
      class="py-2 lg:py-6 overflow-hidden" 
    >
        <div class="">
            <div class="flex my-auto w-full justify-evenly mt-8 lg:mt-16 lg:mb-8">
                <div class="font-bold bold text-3xl lg:text-4xl text-center text-white">HOW TO PLAY</div>
            </div>
            <div class="flex justify-center text-white w-full mx-auto" style="max-width:82rem;" >
                <div class="flex flex-wrap my-auto w-full ">
                   <div class=" animate__bounceInUp animated mx-auto w-11/12 sm:w-1/2 md:w-1/4 mt-4 animate__slow"><img class="instructions mx-auto px-2 lg:px-0" src="assets/img/instructions/block-1.png" alt=""></div>
                   <div class="animate__bounceInUp animated mx-auto w-11/12 sm:w-1/2 md:w-1/4 mt-4 animate__slow"><img class="instructions mx-auto px-2 lg:px-0" src="assets/img/instructions/block-2.png" alt=""></div>
                   <div class="animate__bounceInUp animated hidden md:block mx-auto w-11/12 sm:w-1/2 md:w-1/4 mt-4 animate__slow"><img class="instructions mx-auto px-2 lg:px-0" src="assets/img/instructions/block-3.png" alt=""></div>
                   <div class="animate__bounceInUp md:hidden animated mx-auto w-11/12 sm:w-1/2 md:w-1/4 mt-4 animate__slow"><img class="instructions mx-auto px-2 lg:px-0" src="assets/img/instructions/block-3-mobile.png" alt=""></div>
                   <div class="animate__bounceInUp animated mx-auto w-11/12 sm:w-1/2 md:w-1/4 mt-4 animate__slow"><img class="instructions mx-auto px-2 lg:px-0" src="assets/img/instructions/block-4.png" alt=""></div>
                </div>
            </div>
            <!-- <div class="flex justify-center text-white w-3/4 mx-auto text-center mt-10" >
                <p class="text-3xl">Race against the clock to spot 5 differences in 3 photos to earn 300 Miles!</p>
            </div> -->
        </div>
    </div>
    
</template>
<script>
    export default {
        props:{
        },
        data () {
           return { 
           
            }
        },
        computed:{
        },
        watch:{
         
        },
        methods:{

        }
    }
</script>
<style lang="scss" scoped>
    @media screen and (max-height:480px) {
        .instructions{
            max-width: 1800px;
        }
    }
    @media screen and (max-height:600px) {
        .instructions{
            max-width: 270px;
        }
    }
</style>