<template>
    <div
      class="frame w-full lg:h-auto text-white flex justify-evenly text-1xl lg:text-3xl py-6 " :class="{ hidden: this.$parent.gameHidden }"
    >

      <div class="lg:w-1/2 w-full bg-black">
        <UiPhoto :photoId = "this.photoId" version=1 @goodClick="correct"  @badClick="incorrect" />
      </div>
      <div class="lg:w-1/2 w-full bg-black">
        <UiPhoto :photoId = "this.photoId" version=2 @goodClick="correct"  @badClick="incorrect" />
      </div>
    </div>
    
</template>
local
<script>
    export default {
        props:{
        },
        data () {
           return {
             photoId : '102020-01'
           }
        },
        computed:{
        },
        mounted() {
        },
        methods:{
          correct(id, label){
            console.log('good click' + label)
          },
          incorrect(){
            console.log('bad click');
          }
        }
    }
</script>
<style lang="scss" scoped>
  .frame{
    @media screen and (min-height:715px) {
     margin-top:2%;
    }
  }
</style>