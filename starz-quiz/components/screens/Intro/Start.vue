<template>
    <div
      class="py-2 lg:py-6" 
    >
        <div class="">
            <div class="flex justify-center text-white w-full" >
                <div class="my-auto w-full">
                    <img class="mx-auto foat-logo" src="imgs/foato-logo.svg" alt="Foato Logo">
                </div>
            </div>
            <div class="flex justify-center text-white w-3/4 mx-auto text-center mt-4 lg:mt-10 mb-2 lg:mb-0" >
                <p class="xfinity-brown-light text-2xl lg:text-3xl">Race against the clock to spot 5 differences in 3 photos to earn 300 Miles!</p>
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