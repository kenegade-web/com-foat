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
    computed:{
        audioTracks(){
            return this.$store.state.game.audio[this.$store.state.game.gameVersion]
        },
        audioPlay(){
            return this.$store.state.game.audioPlay
        },
        audioOn(){
            return this.$store.state.game.audioOn
        },
        audioStop(){
            return this.$store.state.game.audioStop
        },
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
            this.audioOn ? this.$store.dispatch('game/audioOff') : this.$store.dispatch('game/audioOn')
        }
    }
}
</script>