<template>
  <div
    class="text-center transition-colors duration-200  px-6 pt-2 pb-1 rounded-full cursor-pointer" 
    :class="colorClasses" 
    @click="clickAudio"
  >
    <slot />
  </div>
</template>
<script>
import { mapState } from 'vuex'

export default {
  props: {
    color: String
  },
  computed: {
    colorClasses(){
      if(this.color == 'white'){
        return 'bg-white hover:text-blue-600 text-blue-500'
      } else {
        return 'bg-blue-500 hover:bg-blue-600 text-white';
      }
    }
  },
  methods:{
    clickAudio(){

      this.$store.dispatch('audio/handleAudio',{mode:'play', audioId:'buttonClick'})
    }
  }
}
</script>
