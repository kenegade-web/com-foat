<template>
    <div>
        <div class="mute-button absolute ml-2 mt-3 mute-button top-0 w-8 opacity-75 hover:opacity-100 cursor-pointer"  @click="toggleAudio" >
            <img src="imgs/audio-off.svg" alt="" v-if="!audioOn">
            <img src="imgs/audio-on.svg" alt="" v-else>
        </div>
        <!-- <audio v-for="audio in audioTracks" :ref="audio.name" :key="audio.index" :src="require('@/static/sfx/'+audio.file)" :loop="audio.loop"/> -->
        <!-- <audio ref="sfxbutton" :src="require('@/static/sfx/Button_05.mp3')"></audio>
        <audio ref="sfxreveal" :src="require('@/static/sfx/Reveal_07.mp3')"></audio>
        <audio ref="sfxbutton" :src="require('@/static/sfx/Underscore_06.mp3')" loop></audio> -->
    </div>
</template>
<script>
import {mapState} from 'vuex'
export default {
    data(){
        return{
            audioOn:true,
            audioPlay:'',
            audioStop:'',
        }
    },
   
    watch:{
        audioPlay:function(val){
            //this.playAudio(val)
        },
        audioStop: function(val){
            //this.killAudio(val)
        }
    },
    computed:{
        ...mapState({
            audioTracks: (state)=> state.audioTracks
        }),
    },
    methods:{
        playAudio(audioId){
            // if(this.audioOn){
            //         audioId !== '' ? this.$nextTick(() => {
            //             this.$refs[audioId][0].play()
            //             console.log(this.$refs[audioId][0])
            //     }) : null 
            // }
        },
        killAudio(audioId){
            audioId !== '' ? this.$refs[audioId][0].pause() : null 
        },
        muteAudio(audioId){
            audioId !== '' ? this.$refs[audioId][0].muted = true : null 
        },
        unMuteAudio(audioId){
            if(this.audioOn){
            audioId !== '' ? this.$refs[audioId][0].muted = false : null 
            }
        },
        toggleAudio(){
            this.audioOn ? this.$nextTick(() => {
                this.audioOn = false
                this.$refs.music[0].muted = true 
            }) : (this.audioOn = true, this.$refs.music[0].muted = false)
        }
    }
}
</script>