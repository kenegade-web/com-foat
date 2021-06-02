<template>
  <div class="chances grid grid-cols-3 gap-1 floating">
    <span v-for="(chance, i) in chances" :key="i" class="chance remove"
      ><img src="@/assets/imgs/svg/heart.svg" alt=""
    /></span>
  </div>
</template>

<script>
export default {
  data() {
    return {
      heart: '@/assets/imgs/svg/heart.svg',
    }
  },
  props: ['chances'],
}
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

.chance img {
  width: 2.5rem;
  margin-bottom: -4px;
}
</style>
