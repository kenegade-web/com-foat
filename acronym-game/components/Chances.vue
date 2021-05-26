<template>
  <div class="chances grid grid-cols-3 gap-1">
    <span class="chance"><span class="material-icons">favorite</span></span>
    <span class="chance"><span class="material-icons">favorite</span></span>
    <span class="chance"><span class="material-icons">favorite</span></span>
  </div>
</template>

<script>
export default {}
</script>

<style scoped>
.chance {
  width: 4.5rem;
  height: 4.5rem;
  border: 6px solid white;
  border-radius: 50%;
  background: #1765cc;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: 1rem;
}

.chance span {
  font-size: 2.5rem;
  margin-bottom: -3px;
}
</style>
