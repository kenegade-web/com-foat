<template>
    <div>
        <div class="mute-button absolute ml-2 mt-3 mute-button top-0 w-8 opacity-75 hover:opacity-100 cursor-pointer"  @click="toggleAudio" >
            <img src="imgs/audio-off.svg" alt="" v-if="!this.audioOn">
            <img src="imgs/audio-on.svg" alt="" v-else>
        </div>
        <audio v-for="audioItem in audioTracks" :ref="audioItem.name"  :key="audioItem.id" :src="require('~/static/sfx/'+audioItem.fileName)" :loop="audioItem.loop"/>
    </div>
</template>
<script>
import {mapState} from 'vuex'
export default {

    computed:{
        ...mapState({
            audioTracks: (state)=> state.audio.audioTracks,
            audioOn: (state)=> state.audio.audioOn,
            audioMode: (state)=> state.audio.audioMode,
            audioId: (state)=> state.audio.audioId,
        })
    },
    watch:{
        audioMode(audioMode){
            if(this.audioOn && audioMode !== ''){
                audioMode == 'play' ? this.playAudio() : 
                audioMode == 'stop' ? this.killAudio() : null
                this.$store.commit('audio/setAudioMode','')
            }
        },
    },
    methods:{
        playAudio(){
            console.log(this.audioId)
            this.audioId !== '' ? this.$nextTick(() => {
                this.$refs[this.audioId][0].volume = 1
                this.$refs[this.audioId][0].play()
                this.$store.commit('audio/setAudioId','')
            }) : null 
        },
        killAudio(){
            this.$refs['music'][0].volume = 0
            this.audioId !== '' ? this.$refs[this.audioId][0].volume = 0 : null 
        },
        toggleAudio(){
            this.audioOn ? this.muteAudio() : this.unmuteAudio()
            this.$store.commit('audio/toggleAudio')
        },
        muteAudio(){
            Object.keys(this.$refs).forEach(el => {
                this.$refs[el][0].volume = 0
            });
        },
         unmuteAudio(){
            Object.keys(this.$refs).forEach(el => {
                console.log(el)
                this.$refs[el][0].volume = 1
            });
        }
    }
}
</script>