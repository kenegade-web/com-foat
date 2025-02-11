<template lang="pug">
main
  include ../assets/pug/index
  Main
</template>
<script>
export default {
  middleware: ['password-protect'],
  mounted() {
    this.$store.commit("preloadImages", [
                    "bg-room-1.jpg",
                    "bg-room-1b.jpg",
                    "task-1-1-image.jpg",
                    "task-1-2-image.jpg",
                    "task-1-3-game.jpg",
                    "task-1-4-image.jpg",
                    "task-1-5-image.jpg",
                    "task-1-5b-image.jpg",     
                    "bg-room-2-backdrop.jpg",
                    "bg-room-2alt.jpg",
                    "bg-room-3.jpg",
                    "bg-room-3-backdrop.jpg",
                    "task-2-1-image.jpg",
                    "task-2-2-image.jpg",
                    "task-2-3-image.jpg",
                    "task-2-4-image.jpg",
                    "task-2-4b-image.jpg",
                    "task-2-5-game.jpg",
                    "task-3-1-image.jpg",
                    "task-3-2-image.jpg",
                    "task-3-3-image.jpg",
                    "task-3-4-image.jpg",
                    "task-3-5-image.jpg",
                ])
  }
}
</script>
