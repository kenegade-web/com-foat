<template>
    <ul class="game-bg-shapes">
        <li :class="currentShape" class="active first"></li>
        <li :class="currentShape" class="active first"></li>
        <li :class="currentShape" class="active first"></li>
        <li :class="currentShape" class="active first"></li>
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
}
</script>
