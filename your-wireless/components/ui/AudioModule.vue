<template>
    <div>
        <div class="mute-button absolute ml-2 mt-3 mute-button top-0 w-8 opacity-50 hover:opacity-75 cursor-pointer"  @click="toggleAudio" >
            <img src="imgs/audio-off.svg" alt="" v-if="!audioOn">
            <img src="imgs/audio-on.svg" alt="" v-else>
        </div>
        <audio v-for="audio in audioTracks" :ref="audio.name" :key="audio.id" :src="require('@/static/sfx/'+audio.file)" :loop="audio.loop"/>
        <!-- <audio ref="sfxbutton" :src="require('@/static/sfx/Button_05.mp3')"></audio>
        <audio ref="sfxreveal" :src="require('@/static/sfx/Reveal_07.mp3')"></audio>
        <audio ref="sfxbutton" :src="require('@/static/sfx/Underscore_06.mp3')" loop></audio> -->
    </div>
</template>
<script>
export default {
    data(){
        return{
            audioTracks:{
                'swoosh': { 'name': 'swoosh', 'file': 'swoosh.mp3', 'id': 1, 'loop': false },
                'click': { 'name': 'click', 'file': 'Button_04.mp3', 'id': 2, 'loop': false },
                'shuffle': { 'name': 'shuffle', 'file': 'card-shuffle.mp3', 'id': 3, 'loop': false },
                'correct': { 'name': 'correct', 'file': 'correct.mp3', 'id': 4, 'loop': false },
                'incorrect': { 'name': 'incorrect', 'file': 'incorrect.mp3', 'id': 5, 'loop': false },
            },
            audioOn:'',
            audioPlay:'',
            audioStop:'',


        }
    },
   
    watch:{
        audioPlay:function(val){
            this.playAudio(val)
        },
        audioStop: function(val){
            this.killAudio(val)
        }
    },
    methods:{
        playAudio(audioId){
            audioId !== '' ? this.$nextTick(() => {
                 this.$refs[audioId][0].play()
            }) : null 
        },
        killAudio(audioId){
            audioId !== '' ? this.$refs[audioId][0].muted = true : null 
        },
        toggleAudio(){
            console.log(this.audioOn)
            this.audioOn ? this.audioOn == false : this.audioOn == true
        }
    }
}
</script>