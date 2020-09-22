<template>

    <div
      class="absolute bg-blue-500 w-full text-white py-2 lg:py-4 footer" :class="{ hidden: this.$parent.gameHidden }"
    >
      <div class="max-w-6xl mx-auto px-6 text-base text-white my-auto lg:text-1xl lg:pt-1 text-center">{{copy}}</div>
    </div>
    
</template>

<script>
    export default {
        props:{
            isStreaking:Boolean,
        },
        data () {
           return {
                copy:"Xfinity Home Indoor / Outdoor Cameras have easy self-installation – customers can hook them up at their convenience."

           }
        }
    }
</script>
<style lang="scss" scoped>
  .footer{
    @media screen and (min-height:715px) {
      @apply .bottom-0;
    }
  }
</style>