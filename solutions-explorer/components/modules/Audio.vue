<template lang="pug">
.mute-button.ml-5.mt-3.w-8.opacity-75(class='hover:opacity-100' @click='toggleAudio')
    svg#audio-on(viewBox='0 0 165 165' v-if='!this.audioOn')
        path(d='M73.2,35.4c-1.3-0.5-2.8-0.2-3.8,0.8L42.6,63H28.9c-1.9,0-3.4,1.5-3.5,3.4v30.4c0,1.9,1.5,3.4,3.5,3.4h13.8  l26.8,26.8c0.6,0.6,1.5,1,2.4,1c0.5,0,0.9-0.1,1.3-0.3c1.3-0.5,2.1-1.8,2.1-3.2V38.6C75.3,37.2,74.5,36,73.2,35.4z')
        path(d='M87.1,100.7c-2.1,0-3.9-1.7-3.9-3.9c0-1,0.4-2,1.1-2.7c6.9-6.9,6.9-18,0.1-24.9c0,0,0,0-0.1-0.1  c-1.5-1.5-1.5-4,0-5.5c1.5-1.5,4-1.5,5.5,0c9.9,9.9,9.9,26,0,35.9C89.1,100.3,88.1,100.7,87.1,100.7z')
        path(d='M100.7,115.9c-2.1,0-3.9-1.7-3.9-3.9c0,0,0,0,0,0l0,0c0-1,0.4-2,1.2-2.7c15.3-15.3,15.3-40,0-55.3  c-1.5-1.5-1.5-4,0-5.5c1.5-1.5,4-1.5,5.5,0c18.3,18.3,18.3,47.9,0.1,66.3C102.8,115.5,101.8,115.9,100.7,115.9z')
        path(d='M114.9,128.5c-2.1,0-3.9-1.7-3.9-3.9c0-1,0.4-2,1.1-2.7c22.2-22.3,22.2-58.3,0-80.6c-1.5-1.5-1.5-4,0-5.5  c1.5-1.5,4-1.5,5.5,0c25.3,25.3,25.3,66.3,0,91.5C116.9,128.1,115.9,128.5,114.9,128.5z')
        circle(cx='82.2' cy='82.2' r='77.7')
    svg#audio-off(viewBox='0 0 165 165' v-else)
        path(d='M79.4,35.6c-1.3-0.5-2.8-0.2-3.8,0.8L48.8,63.2H35c-1.9,0-3.4,1.5-3.4,3.4l0,0V97c0,1.9,1.5,3.4,3.4,3.4h13.8  l26.8,26.8c0.6,0.6,1.5,1,2.4,1c0.5,0,0.9-0.1,1.3-0.3c1.3-0.5,2.1-1.8,2.1-3.2V38.8C81.5,37.4,80.7,36.2,79.4,35.6z')
        path(d='M114.1,81.8l12.5-12.4c1.5-1.5,1.5-4,0-5.5c-1.5-1.5-4-1.5-5.5,0l-12.5,12.4L96.1,63.9c-1.5-1.5-4-1.5-5.5,0 s-1.5,4,0,5.5L103,81.8L90.6,94.1c-1.5,1.5-1.5,4,0,5.5s4,1.5,5.5,0l12.5-12.4l12.5,12.4c1.5,1.5,4,1.5,5.5,0c1.5-1.5,1.5-4,0-5.5 L114.1,81.8z')
        circle(cx='82.2' cy='82.2' r='77.7')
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
                audioMode == 'play' ? this.playAudio()
                    : audioMode == 'stop' ? this.killAudio()
                        : audioMode == 'volume' ? this.handleVolume()
                            : null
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
<style lang="sass">
.mute-button
    position: absolute
    top: 0
    left: 0
    width: 32px
    z-index: 1000
    path
        fill: currentcolor
    circle
        fill: none
        stroke: currentcolor
        stroke-width: 9
        stroke-miterlimit: 10
</style>