<template>
  <div
    class="bg-cover lg:px-20 w-full h-full mx-auto flex flex-col absolute top-0 left-0 z-10"
  >
    <div
      class="w-5/6 px-10 mx-auto w-full h-full flex my-auto rounded-lg"
      style="max-height: 450px; max-width: 900px;"
    >
      <div class="flex flex-wrap mx-auto w-full py-auto">
        <div class="w-full my-auto w-full lg:mt-12">
          <iframe
            id="trailer"
            :class="{ hidden: hideVideo }"
            class="w-11/12 lg:w-full lg:h-full mx-auto animated fadeIn"
            style="min-height: 320px;"
            :src="videoId"
            frameborder="0"
            allow="autoplay; fullscreen"
            allowfullscreen
          ></iframe>
          <!--                         <iframe v-bind:class="{'hidden':hideVideo}" class="lg:hidden mx-auto animated fadeIn" :src="videoId" id='trailer' width="500" height="300" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>
                        <iframe v-bind:class="{'hidden':hideVideo}" class="hidden lg:flex mx-auto animated fadeIn" :src="videoId" id='trailer' width="720" height="300" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe> -->
        </div>
        <div class="w-full flex justify-center">
          <button
            :class="{ hidden: isHidden }"
            class="animated fadeInUp pill-button bg-yellow hover:bg-light-orange lg:mt-3"
            @click="nextClicked"
          >
            NEXT
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Player from '@vimeo/player'

export default {
  name: 'Video',
  props: {
    renderedVideo: String,
  },
  Player,
  data() {
    return {
      isHidden: true,
      hideVideo: true,
      player: Player,
      videoId: 'https://player.vimeo.com/video/612911922',
    }
  },
  mounted() {},
  methods: {
    setVideo() {
      const obj = this
      setTimeout(() => (this.hideVideo = false), 100)
      setTimeout(() => (this.isHidden = false), 2500)
      const iframe = document.querySelector('iframe')
      obj.player = new Player(iframe)
      obj.player.on('play', function () {
        console.log('Im playing!!')
        obj.$parent.$parent.$parent.$refs.audio.muteAudio()
      })
    },
    nextClicked(event) {
      //this.$parent.$parent.$parent.$refs.audio.playAudio('button_click');
      this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'buttonClick'})
      this.$parent.$parent.$parent.$refs.audio.unmuteAudio()
      this.$emit('clicked')
      this.player.pause()
    },
  },
}
</script>
