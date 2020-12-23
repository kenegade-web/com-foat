<template>
<div class="wrap absolute h-65 top-0 w-full z-50">
    <div class="text-3xl" @click="changeStage">NEXT STAGE</div>
  </div>
</template>
<script>
export default {
  data(){
      return{
          pacman:Object,
          nuxtStage:0
      }
  },
    methods:{
        changeStage(){
            this.$emit('stageChanged')
        }
    }
}
</script>
