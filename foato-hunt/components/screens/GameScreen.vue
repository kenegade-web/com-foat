<template>
    <div
      class="md:overflow-hidden bg-black w-full justify-evenly text-2xl lg:text-3xl" :class="{ hidden: this.$parent.gameHidden }"
    >
      <UiHud ref="hud"/>
      <ScreensPhotoFrame/>
    </div>
    
</template>

<script>
    export default {
        props:{
        },
        data () {
           return {
           }
        },
        computed:{
        },
        mounted() {
        },
        methods:{
          
        }
    }
</script>
