<template >
  <div>
      <div class="mute-button absolute ml-5 mt-3 mute-button top-0 w-8 opacity-75 hover:opacity-100 z-30 left-0 cursor-pointer"  @click="toggleAudio" >
          <img src="img/audio-off.svg" alt="" v-if="!this.audioOn">
          <img src="img/audio-on.svg" alt="" v-else>
      </div>
      <audio v-for="audioItem in audioTracks" :ref="audioItem.name"  :key="audioItem.id" :src="require('~/static/sfx/'+audioItem.fileName)" :loop="audioItem.loop"/>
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
        }),
    },
    watch: {
        audioMode(audioMode) {
            if (this.audioOn && audioMode !== '') {
                audioMode === 'play'
                    ? this.playAudio()
                    : audioMode === 'stop'
                    ? this.killAudio()
                    : audioMode === 'volume'
                    ? this.handleVolume()
                    : null
                this.$store.commit('audio/setAudioMode', '')
            }
        },
        volume() {
            this.handleVolume()
        },
    },
    methods: {
        playAudio() {
            console.log(this.audioId)
            this.audioId !== ''
                ? this.$nextTick(() => {
                      this.$refs[this.audioId][0].volume = 1
                      this.$refs[this.audioId][0].play()
                      this.$store.commit('audio/setAudioId', '')
                  })
                : null
        },
        killAudio() {
            this.$refs['music'][0].volume = 0
            this.audioId !== ''
                ? (this.$refs[this.audioId][0].volume = 0)
                : null
        },
        toggleAudio() {
            this.audioOn ? this.muteAudio() : this.unmuteAudio()
            this.$store.commit('audio/toggleAudio')
        },
        handleVolume() {
            this.audioOn
                ? (this.$refs[this.audioId][0].volume = this.volume)
                : null
        },
        muteAudio() {
            Object.keys(this.$refs).forEach((el) => {
                this.$refs[el][0].volume = 0
            })
        },
        unmuteAudio() {
            Object.keys(this.$refs).forEach((el) => {
                console.log(el)
                this.$refs[el][0].volume = 1
            })
        },
    },
}
</script>

<style lang="sass" scoped>
.mute-button
    position: absolute
    top: 0
    left: 0
    width: 2rem
    margin: 0.75rem 0 0 1.25rem
    opacity: 0.75
    cursor: pointer
    z-index: 30
    &:hover
        opacity: 1
</style>
