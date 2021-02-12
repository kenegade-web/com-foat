<template>
    <div>
        <div class="mute-button absolute ml-2 mt-3 mute-button top-0 w-8 opacity-75 hover:opacity-100 cursor-pointer"  @click="toggleAudio" >
            <img src="imgs/audio-off.svg" alt="" v-if="!this.audioOn">
            <img src="imgs/audio-on.svg" alt="" v-else>
        </div>
        <audio v-for="audio in audioTracks" :ref="audio.name" :key="audio.index" :src="require('@/static/sfx/'+audio.file)" :loop="audio.loop"/>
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
            console.log('saw it!')
            if(this.audioOn){
                audioMode === 'play' ? this.playAudio() : 
                audioMode ==='stop' ? this.killAudio() : null
            }
        },
    },
    methods:{
        playAudio(){
            console.log('playing it!')
            this.audioId !== '' ? this.$nextTick(() => {
                this.$refs[this.audioId][0].muted = false
                this.$refs[this.audioId][0].play()
            }) : null 
            this.$store.commit('audio/setAudioMode','')
        },
        killAudio(){
            this.audioId !== '' ? this.$refs[this.audioId][0].muted = true : null 
        },
        toggleAudio(){
            this.audioOn ? this.$store.dispatch('audio/handleAudio',{mode:'stop', audioId:'music'}) : null
            this.$store.commit('audio/toggleAudio')
        }
    }
}
</script>