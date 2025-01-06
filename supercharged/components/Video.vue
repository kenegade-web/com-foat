<template lang="pug">
.video-module
    video.videoOverlay(muted playsinline width="100%" height="100%" id="video" autoplay :class="{show: videoPlay === 'play'}")
        source(:src="`${this.videoDir}${videoFile}`" :key='videoFile' type="video/mp4")
</template>

<script>
import { mapState } from "vuex";
export default {
  mounted() {
    this.theVideo = document.querySelector("#video");
  },
  computed: {
    ...mapState(["videoPlay", "view", "videoFile"]),
    videoDir() {
      let dir =
        process.env.NODE_ENV === "production" ? "supercharged/game/video/" : "video/";
      return dir;
    },
  },
  watch: {
    videoPlay(newVal) {
      // Handle video playback when view changes
      if (newVal === "play") {
        this.playVideo();
      }
    },
  },
  methods: {
    playVideo(val) {
      let playPromise = this.theVideo.play();
      if (playPromise !== undefined) {
        playPromise
          .then(function () {
            console.log("playing");
          })
          .catch(function (error) {
            // Automatic playback failed.
            // Show a UI element to let the user manually start playback.
          });
      }
    },
  },
};
</script>

<style lang="sass" scoped>
.video-module
    position: absolute
    width: 101%
    height: 101%
    z-index: 1000
    left: -0.5%
    top: -0.5%
    pointer-events: none
    .videoOverlay
        opacity: 0
        width: 100cqw !important
        height: 56.25cqw !important
        min-height: 100cqh
        min-width: 177.77cqh
        position: absolute !important
        top: 50% !important
        left: 50% !important
        transform: translate(-50%, -50%)
        transition: all .3s
        &.show
            opacity: 1
</style>
