<template>
    <div
      class="w-full lg:h-auto text-white flex justify-evenly text-1xl lg:text-3xl py-6" :class="{ hidden: this.$parent.gameHidden }"
    >

      <div class="w-1/2 bg-black">
      
      </div>
      <div class="w-1/2 bg-black"></div>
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
