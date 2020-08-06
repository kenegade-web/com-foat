<template>

    <div class="justify-center mx-16 w-full px-5 pt-2  lg:mx-16">
        <div class="lg:py-6 flex justify-around w-full mx-auto mb-2 rounded-lg" style="background: linear-gradient(63.21deg, #746EA4 40.48%, #AAA4D5 100%);">
            <div class="text-center my-auto text-white text-1xl lg:text-2xl leading-tight">
                POINTS
                <br>
                <span class="font-thin">{{ this.$parent.$parent.totalPoints }}</span>
            </div>
            <div class="my-auto">
                <img class="my-auto mx-auto" style="max-width: 300px; " src="imgs/title.png" />
            </div>
            <div v-bind:class='{hidden:isStreaking}' class="text-center my-auto text-white text-1xl lg:text-2xl leading-tight">
                STREAK!
                <br>
                <span class="font-thin">{{ this.$parent.$parent.streakCount }} of 3</span>    
            </div>
            <div v-bind:class='{hidden:!isStreaking}' class="text-center my-auto text-white text-1xl lg:text-2xl leading-tight">
                YOU'RE ON
                <br>
                A STREAK!  
            </div>
        </div>
        <div class="bg-gray-200 mb-2">
            <div class="w-full h-2 bg-red-500  bg-contain" style=" transition: width .25s; background-color: #E1306C;" :style="'width: ' + parseInt(this.currentTimer) + '%'"></div>
        </div>
    </div>
    
</template>

<script>
    export default {
        name:'HUD',
        props:{
            isStreaking:Boolean,
        },
        data () {
           return {
                timerInSec: 90, // 3min
                currentTime: 90,
                streak: '',
                points: 0,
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
