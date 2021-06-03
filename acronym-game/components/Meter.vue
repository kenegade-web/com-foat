<template>
  <div class="meter-border floating-hud" :class="{ ping: streak }">
    <div class="meter grid grid-cols-10 gap-1">
      <span v-for="(step, i) in 10" :key="step * i" />
    </div>
    <div class="meter grid grid-cols-10 gap-1">
      <span
        v-for="step in progress"
        :key="step + random"
        class="active remove"
      />
    </div>
  </div>
</template>

<script>
export default {
  props: {
    progress: {
      type: Number,
      default: 0,
    },
    streak: Boolean,
  },
  data() {
    return {}
  },
  computed: {
    random() {
      return Math.random()
    },
  },
}
</script>

<style scoped>
.meter-border {
  border: 6px solid;
  height: 96px;
  width: 60%;
  margin: 2.5% 0 0 5%;
  border-radius: 46px;
  padding: 6px;
}

.meter {
  height: 72px;
  width: 96%;
  overflow: hidden;
  border-radius: 40px;
  position: absolute;
}

.meter span {
  background: linear-gradient(180deg, #eeeeee, #ffffff);
}

.meter span.active {
  background: linear-gradient(180deg, #0853b4, #1765cc);
}
</style>
