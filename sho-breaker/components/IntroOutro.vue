<template>
    <div class="w-full mx-auto my-auto" >      
       <div data-v-fe2ecd58="" id="brick-on-top" style="background: url('assets/img/bricks-top.png'); background-position: top;" class="py-4"> 
            <img data-v-fe2ecd58="" src="assets/img/showtime-w.svg" alt="logo" class="logo-top">
        </div>
        <div id="middle-part" class="mt-16 xl:mt-24 mb-4" v-if="this.stage == 1">
            <img
            src="assets/img/shobreaker-logo.svg"
            alt="Shobreaker logo"
            class="logo-middle max-w-md"
            />
        </div>
        <div class="" style="min-height:400px;">

            <IntroStart v-if="this.stage == 1"/>
            <IntroInstructions class="z-10" v-if="this.stage == 2"/>
            <OutroEnd v-if="this.stage == 3"/>
            <div class="flex justify-evenly justify-items-center max-w-3xl mx-auto w-full">

            <div class="relative bg-black hover:bg-white hover:text-red-700 mx-auto mt-6 pt-2 pb-1 lg:pb-2 lg:pt-3 text-1xl lg:text-2xl text-center text-white uppercase w-76 z-20 cursor-pointer" @click="nextFrame">{{buttonText}}</div>
            <div class="relative bg-gray-700 hover:bg-white hover:text-red-700 mx-auto mt-6 pt-2 pb-1 lg:pb-2 lg:pt-3 text-1xl lg:text-2xl text-center text-white uppercase w-76 z-20 cursor-pointer" @click="visitShoplace" v-if="this.stage==3">Visit ShoPlace</div>
            </div>
          </div>
          <div id="brick-bottom" style="background: url('assets/img/bricks-top.png'); background-position: top;" class="pt-20 mt-16">
      
      </div>
    </div>
    
</template>
<script>
    export default {
        props:{
        },
        data () {
           return { 
             stage:1
            }
        },
        computed:{
          buttonText(){
            switch(this.stage){
              case 1:
                return "NEXT"
                break;
              case 2:
                return "BREAK OUT THE SHOWS"
                break;
              case 3: 
                return "PLAY AGAIN" 
                break;
            }
          },
         
        },
        watch:{
          
        },
        methods:{
          nextFrame(){
            this.stage > 1  ? this.$emit('goBreakout') : this.stage++;  
          },
          visitShoplace(){
            window.open('https://www.sho.com/shoplace/comcast')
          }
        }
    }
</script>
<style lang="scss" scoped>
  .frame{
    height:70vh;
    @media screen and (min-height:715px) {
     margin-top:2%;
    }
  }
</style>