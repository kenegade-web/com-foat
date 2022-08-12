<template lang='pug'>
div
  ModulesPhoneRotationMessage
  ScreensMain
</template>

<script>
export default {
  middleware: ['password-protect']
}
</script>


<style lang='sass'>
body, html
    // overflow: hidden
    background: $mm-white
    color: $mm-black
    user-select: none
    -webkit-tap-highlight-color: transparent
</style>
