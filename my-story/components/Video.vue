<template>
  <div>
    <vue-vimeo-player ref="player" :video-id="videoID"/>
  </div>
</template>

<script>
import { vueVimeoPlayer } from "vue-vimeo-player";

export default {
  data() {
    return {
      videoID: 420233198
    };
  },
  components: { vueVimeoPlayer }
};
</script>