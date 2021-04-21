<template>
    <div
      class="py-2 lg:py-6" 
    >
        <div class="" v-if="this.perfectScore">
            <div class="flex justify-center text-white w-full max-w-2xl mx-auto mt-16" >
                <div class="my-auto w-full">
                    <h3 class="text-3xl text-center lg:text-4xl font-bold uppercase my-auto">You Broke Out Every Shows!</h3>
                </div>
            </div>
            <div class="flex flex-col justify-center text-white w-3/4 mx-auto text-center py-1 lg:py-8   max-w-2xl mx-auto" >
            <hr class="max-w-md w-full mx-auto mb-4"/>
                <p class="xfinity-brown-light text-1xl lg:text-2xl">Just by saying "SHOWTIME" into their Xfinity Voice Remote, fans everywhere can once again watch SHOWTIME Originals (with no little bricks in front of them).</p>
                <p class="text-2xl lg:text-3xl mb-8">You also earned {{this.score}} out of 300 Miles</p>
                <p class="xfinity-brown-light text-1xl lg:text-2xl">Play again to break out more shows. Or visit Xfinity.SHOPlace.com for tips and tools to help you sell SHOWTIME.</p>
            </div>
        </div>
        <div class="" v-else>
            <div class="flex justify-center text-white w-full max-w-2xl mx-auto mt-16" >
                <div class="my-auto w-full">
                    <h3 class="text-3xl text-center lg:text-4xl font-bold uppercase my-auto">GASP! You Couldn't Break Out All the Shows!</h3>
                </div>
            </div>
            <div class="flex flex-col justify-center text-white w-3/4 mx-auto text-center py-1 lg:py-8   max-w-2xl mx-auto" >
            <hr class="max-w-md w-full mx-auto mb-4"/>
                <p class="text-2xl lg:text-3xl mb-8">You did earn {{this.score}} out of 300 Miles</p>
                <p class="xfinity-brown-light text-1xl lg:text-2xl">Try again to see if you can break out all the SHOWTIME Originals for Xfinity subscribers and earn all 300 Miles.</p>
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
             copy: '<strong>Did you know?</strong> The Base Home System is a great option for smaller homes with one to two entrances. '
            }
        },
        computed:{
            perfectScore(){
                  return Math.round(this.$parent.$parent.score) == 300 
            },
             score(){
                 return Math.round(this.$parent.$parent.score)
             }
        },
        watch:{
         
        },
        methods:{

        }
    }
</script>
<style lang="scss" scoped>
    .foat-logo{
            max-width: 450px;
        }

    .belt-glass{
            max-width:300px;
        }
     @media screen and (max-height:400px) {
        .foat-logo{
            max-width: 210px;
        }
        .belt{
            max-width:70px;
        }
    }
    
</style>