<template lang="pug">
  <div>
    PhoneRotationMessage
    ScreensGame
  </div>
</template>

<script>


export default {
    middleware:['password-protect'],
    mounted(){
      //console.log(this.$router.currentRoute.query)

    }
}
</script>

<style lang="sass">
body
    overflow: hidden
    background: #031323
    user-select: none
    user-drag: none
</style>
