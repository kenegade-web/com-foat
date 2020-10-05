<template>

    <div class="relative">
        <div class="z-10 cursor-pointer bg-white">
          <div>
              <UiHitspot v-for="hitspot in hitspots" :key="hitspot.id" :id="hitspot.id" :label="hitspot.label"/>
            <!-- <div class="hitspot bg-black absolute z-20" :class="{highlight:hitspot.clicked}" :style="'width:'+hitspot.w+'; height:'+ hitspot.h+'; top:'+hitspot.t+ '; left:'+hitspot.l +';'" @click="$set(hitspot, 'clicked', !hitspot.null); goodClick(this, hitspot.id, hitspot.label)"></div> -->
          </div>
  
            <img class="w-100 mx-auto" :src="'/imgs/photos/' + photoId + '/'+version+'.jpg'" alt="" @click="badClick">
        </div>
    </div>
    
</template>

<script>
    export default {
        props:{
            version: String
        },
        mounted(){
            console.log('photo Mounted')
        },
        data () {
           return {
               payload:{
                   x:0,
                   y:0
               }
           }
        },
        computed:{
            photoId(){
                return this.$store.state.game.photoBank[this.$store.state.game.currentPhoto].file
            },
            hitspots(){
                return this.$store.state.game.photoBank[this.$store.state.game.currentPhoto].hitspots
            },
            yOffset(){
                return this.$store.state.game.frameTop
            },
            currentPhoto(){
                return this.$store.state.game.currentPhoto
            }

        },
        methods:{
            badClick(e){
                ///FRAMETOP IS ACTUALLY SET IN THE PARENT PHOTOFRAME COMPONENT USNG THIS "BADCLICK EMISSION"
                this.$emit('badClick')

                this.payload.x = (e.pageX - 30)+'px'
                this.payload.y = (e.pageY - this.yOffset)+'px'
                this.$store.dispatch('game/clickBad', this.payload)
            },
        }
    }
</script>
