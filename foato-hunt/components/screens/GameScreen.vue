<template>
    <div
      class="bg-white w-full justify-evenly text-2xl lg:text-3xl" :class="{ hidden: this.$parent.gameHidden }"
    >
      <UiHud/>
      <ScreensPhotoFrame/>
      <UiFooter/>
      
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
