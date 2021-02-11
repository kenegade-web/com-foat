<template>
    <div>
        <div class="mute-button absolute ml-2 mt-3 mute-button top-0 w-8 opacity-75 hover:opacity-100 cursor-pointer"  @click="toggleAudio" >
            <img src="imgs/audio-off.svg" alt="" v-if="!audioOn">
            <img src="imgs/audio-on.svg" alt="" v-else>
        </div>
        <audio v-for="audio in audioTracks" :ref="audio.name" :key="audio.index" :src="require('@/static/sfx/'+audio.file)" :loop="audio.loop"/>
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
    computed:{
        ...mapState({
            audioTracks: (state)=> state.audio.audioTracks,
            audioOn: (state)=> state.audio.audioOn,
            audioId: (state)=> state.audio.audioId
        })
    },
    methods:{
        playAudio(audioId){
            if(this.audioOn){
                 this.$refs[audioId][0].muted = false
                audioId !== '' ? this.$nextTick(() => {
                    this.$refs[audioId][0].play()
            }) : null 
            }
        },
        killAudio(audioId){
            audioId !== '' ? this.$refs[audioId][0].muted = true : null 
        },
        toggleAudio(){
            console.log(this.audioOn)
            this.audioOn ? this.audioOn = false : this.audioOn = true
        }
    }
}
</script>