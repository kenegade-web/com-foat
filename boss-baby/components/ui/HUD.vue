<template>

    <div class="justify-center mx-16 pt-2 w-full mx-40">
        <div class="flex justify-around mb-2 mx-auto p-2 rounded-lg w-full">
            <div class="text-center my-auto text-white text-1xl lg:text-2xl leading-tight">
                POINTS
                <br>
                <span class="font-thin">{{ this.$parent.$parent.totalPoints }}</span>
            </div>
            <div class="my-auto">
                <img class="my-auto mx-auto" style="max-width: 140px;" src="imgs/title.png" />
            </div>
            <div v-if="isStreaking" class="animated bg-orange border-2 border-black leading-tight my-auto px-6 py-2 rounded rounded-2xl text-1xl text-center text-white zoomIn">
                YOU'RE ON
                <br>
                A STREAK!  
            </div>
            <div v-else class="text-center my-auto text-white text-1xl lg:text-2xl leading-tight">
                STREAK!
                <br>
                <span class="font-thin">{{ this.$parent.$parent.streakCount }} of 3</span>    
            </div>
        </div>
        <div class="mb-2 shadow-md" style="border: 3px inset #6f98fe; background: #2d75ff;">
            <div class="w-full h-2  bg-contain" style="background-color: rgb(255 174 53); border: 4px dotted yellow" :style="'width: ' + parseInt(this.currentTimer) + '%'"></div>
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
            
        },
    }
</script>
