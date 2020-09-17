<template>

    <div
      class="absolute bg-blue-500 bottom-0 w-full text-white py-4" :class="{ hidden: this.$parent.gameHidden }"
    >
      <div class="max-w-6xl mx-auto px-6 text-base text-white my-auto lg:text-2xl lg:pt-1">{{copy}}</div>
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
