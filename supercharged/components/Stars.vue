<template lang='pug'>
.star-module
    canvas#starfall
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState([]) },
    mounted() {
        // Resize the canvases)
        var canvas = document.getElementById("starfall");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        // Now the emitter
        var emitter = Object.create(rectangleEmitter);
        emitter.setCanvas(canvas);
        emitter.setBlastZone(0, 200, canvas.width, canvas.height);
        emitter.particle = star;
        emitter.runAhead(1000);
        emitter.start(30);
    }
}
</script>

<style lang='sass' scoped>
.star-module
    z-index: 1
    filter: blur(2px)
</style>