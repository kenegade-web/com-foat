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
      let dir = process.env.NODE_ENV === "production" ? "video/" : "video/";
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
    },
  },
};
</script>

<style lang="sass" scoped>
.video-module
    position: absolute
    width: 100%
    height: 100%
    z-index: 1000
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
        transition: all .25s
        &.show
            opacity: 1
</style>
