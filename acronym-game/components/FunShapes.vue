<template>
  <ul class="game-bg-shapes">
    <li :class="currentShape" class="active"></li>
    <li :class="currentShape" class="active"></li>
    <li :class="currentShape" class="active"></li>
    <li :class="currentShape" class="active"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
    <li :class="[{ active: isActive }, currentShape]" class="pause"></li>
  </ul>
</template>

<script>
export default {
  props: {
    isActive: Boolean,
    currentShape: {
      type: String,
      default: 'square',
    },
  },
  data() {
    return {}
  },
}
</script>

<style></style>
