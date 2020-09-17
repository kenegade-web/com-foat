<template>
    <div
      class="bg-white w-full flex justify-evenly text-2xl lg:text-3xl" :class="{ hidden: this.$parent.gameHidden }"
    >
      <UiHud/>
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
