<template>
    <div style="z-index:1000;">
        <div class="mute-button absolute ml-5 mt-3 mute-button top-0 w-8 opacity-75 hover:opacity-100 z-30 left-0 cursor-pointer"
            @click="toggleAudio">
            <img src="~/static/img/audio-off.svg" alt="" v-if="!this.audioOn">
            <img src="~/static/img/audio-on.svg" alt="" v-else>
        </div>
        <audio v-for="audioItem in audioTracks" :ref="audioItem.name" :key="audioItem.id"
            :src="require('~/static/sfx/' + audioItem.fileName)" :loop="audioItem.loop" />
    </div>
</template>
<script>
import { mapState } from 'vuex'
export default {

    computed: {
        ...mapState({
            audioTracks: (state) => state.audio.audioTracks,
            audioOn: (state) => state.audio.audioOn,
            audioMode: (state) => state.audio.audioMode,
            audioId: (state) => state.audio.audioId,
            volume: (state) => state.audio.volume,
        })
    },
    watch: {
        audioMode(audioMode) {
            if (this.audioOn && audioMode !== '') {
                audioMode == 'play' ? this.playAudio() :
                    audioMode == 'stop' ? this.killAudio() :
                        audioMode == 'volume' ? this.handleVolume() : null
                this.$store.commit('audio/setAudioMode', '')
            }
        },
        volume(volume) {
            this.handleVolume()
        },
    },
    methods: {
        playAudio() {
            // console.log(this.audioId)
            this.audioId !== '' ? this.$nextTick(() => {
                this.$refs[this.audioId][0].volume = 1
                this.$refs[this.audioId][0].play()
                this.$store.commit('audio/setAudioId', '')
            }) : null
        },
        killAudio() {
            this.$refs['music'][0].volume = 0
            this.audioId !== '' ? this.$refs[this.audioId][0].volume = 0 : null
        },
        toggleAudio() {
            this.audioOn ? this.muteAudio() : this.unmuteAudio()
            this.$store.commit('audio/toggleAudio')
        },
        handleVolume() {
            this.audioOn ? this.$refs[this.audioId][0].volume = this.volume : null
        },
        muteAudio() {
            Object.keys(this.$refs).forEach(el => {
                this.$refs[el][0].volume = 0
            });
        },
        unmuteAudio() {
            Object.keys(this.$refs).forEach(el => {
                // console.log(el)
                this.$refs[el][0].volume = 1
            });
        }
    }
}
</script>
