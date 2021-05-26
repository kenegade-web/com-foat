<template>
  <div class="meter-border">
    <div class="meter grid grid-cols-10 gap-1">
      <span class="active" /><span class="active" /><span class="active" /><span
        class="active"
      /><span class="active" /><span
        class="active"
      /><span /><span /><span /><span />
    </div>
  </div>
</template>

<script>
export default {}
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
  width: 100%;
  overflow: hidden;
  border-radius: 40px;
}

.meter span {
  background: linear-gradient(180deg, #eeeeee, #ffffff);
}

.meter span.active {
  background: linear-gradient(180deg, #0853b4, #1765cc);
}
</style>
