<template>
    <div class="hitspot absolute z-20"  :style="'width:'+ boundaries.w+'; height:'+ boundaries.h+'; top:'+boundaries.t+ '; left:'+boundaries.l +'; transform: rotateZ('+ boundaries.z +'deg);'" @click="goodClick()">
        <img v-if="clicked && boundaries.shape == 'longrectangle'" src="imgs/green-circle-longrect.svg" class="h-full w-full bounceIn" alt="green oval">
        <img v-if="clicked && boundaries.shape == 'rectangle'" src="imgs/green-circle-rect.svg" class="h-full w-full bounceIn" alt="green oval">
        <img v-if="clicked && boundaries.shape == 'square'" src="imgs/green-circle-square.svg" class="h-full w-full bounceIn" alt="green circle">
    </div>
</template>

<script>
    
    export default {
        props:{
            label:String,
            id:Number,
        },
        data () {
           return {
           }
        },
        computed:{
            clicked(){
                return this.$store.state.game.photoBank[this.$store.state.game.currentPhoto].hitspots[this.id].found ? true : false
            },
            photoId(){
                return this.$store.state.game.photoBank[this.$store.state.game.currentPhoto].file
            },
            boundaries(){
                 return this.$store.state.game.photoBank[this.$store.state.game.currentPhoto].hitspots[this.id].boundaries
            },
        },
        methods:{
            goodClick(){
                this.clicked ? null : this.$store.dispatch('game/photoClick', {id:this.id, label:this.label}) 
                this.$store.state.game.differencesFound == this.$store.state.game.totalDifferences ? this.$store.dispatch('game/roundEnd') : null
            }
        }
    }
</script>
