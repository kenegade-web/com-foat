<template>
    <div
      class="py-2 lg:py-6" 
    >
        <div class="">
            <div class="flex justify-center text-white w-full flex-col" >
                <div class="my-auto w-full lg:mb-12">
                    <img class="mx-auto foat-logo" src="imgs/wwe-logo.png" alt="WWE Logo">
                </div>
                <div class="my-auto w-full">
                    <img class="mx-auto foat-logo" src="imgs/spot-logo.svg" alt="Foato Logo">
                </div>
            </div>
            <div class="flex justify-center text-white w-3/4 mx-auto text-center mt-4 lg:mt-10 mb-2 lg:mb-0" >
                <p class="text-2xl lg:text-3xl">Peacock Welcomes WWE Network to the Flock</p>
            </div>
            <div class="flex justify-center text-white w-11/12 lg:w-3/4 mx-auto text-center mt-4 lg:mt-10 mb-2 lg:mb-0" >
                <p class="xfinity-brown-light text-2xl lg:text-3xl">Spot 5 differences in 3 photos of WWE Network action. But you better work fast if you want to earn the 300 Mile Title!</p>
            </div>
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
    .foat-logo{
            max-width: 650px;
        }
    @media screen and (max-height:600px) {
        .foat-logo{
            max-width: 360px;
        }
    }
</style>