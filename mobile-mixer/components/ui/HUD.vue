<template>

    <div
      class="md:mt-6 w-full w-5 h-8 lg:h-auto mt-3 text-white flex justify-evenly text-2xl lg:text-3xl" :class="{ hidden: this.$parent.gameHidden }"
    >
      <div
        class="text-center w-36 bg-black rounded-full lg:pt-1"
        style="min-width: 250px;"
      >
        {{ this.$parent.$parent.points }} Miles
      </div>
      <div
        class="bg-black text-center w-48 lg:w-auto rounded-full h-8 lg:h-auto"
        style="min-width: 250px;"
      >
       <div class="battery-wrap flex h-full overflow-hidden">
         <img class="animated zoomInLeft mx-auto my-auto w-12 lg:w-20" v-if="this.battery == 3" src="imgs/battery-full.png" alt="">
          <img class="animated fadeIn mx-auto my-auto w-12 lg:w-20" v-else-if="this.battery == 2" src="imgs/battery-med.png" alt="">
         <img class="animate-ping fadeIn mx-auto my-auto w-12 lg:w-20" v-else-if="this.battery == 1" src="imgs/battery-low.png" alt="">
         <img class="animated zoomInDown mx-auto my-auto w-12 lg:w-20" v-else src="imgs/battery-empty.png" alt=""> 
       </div>
      </div>
    </div>
    
</template>

<script>
    export default {
        props:{
            isStreaking:Boolean,
        },
        data () {
           return {
                battery:3,
           }
        },
        computed:{
           currentTimer(){
                return (parseFloat(this.currentTime)/parseFloat(this.timerInSec)) * 100;
           }
        },
        mounted() {
            console.log('currentTimer ' + parseInt(this.currentTimer) );
        },
        methods:{
            
        }
    }
</script>
