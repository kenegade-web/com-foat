<template>
    <div
      class="py-2 lg:py-6" 
    >
        <div class="">
            <div class="flex my-auto w-full justify-evenly">
                <div class="font-bold bold text-2xl text-4xl text-center text-white">HOW TO PLAY</div>
            </div>
            <div class="flex justify-center text-white w-full" >
                <div class="flex my-auto w-full justify-evenly">
                   <div class=" w-1/3 animated bounceInUp"><div class="px-6 text-center text-2xl -mb-3 leading-tight">Spot 5 differences between the 2 images</div><img class="instructions mx-auto" src="imgs/instructions/how-to-foato-1.png" alt=""></div>
                   <div class="w-1/3 animated bounceInUp slow "><div class="px-6 text-center text-2xl -mb-3 leading-tight">Click either photo when you spot a difference</div><img class="instructions mx-auto" src="imgs/instructions/how-to-foato-2.png" alt=""></div>
                   <div class="w-1/3 animated bounceInUp slower"><div class="px-6 text-center text-2xl -mb-3 leading-tight">Use a hint if you get stuck – but you only get 3</div><img class="instructions mx-auto" src="imgs/instructions/how-to-foato-3.png" alt=""></div>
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

    @media screen and (max-height:600px) {
        .instructions{
            max-width: 270px;
        }
    }
</style>