<template lang="pug">
ScreensGame
</template>

<script>
export default {
    middleware:['password-protect'],
}
</script>

<style lang="sass">
body
    height: 100vh
    background-image: url(~assets/img/bg-main.jpg)
    background-size: cover
    background-position: 50% 0
    background-color: $x-gray
    user-select: none
    user-drag: none
</style>
