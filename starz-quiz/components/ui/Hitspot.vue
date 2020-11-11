<template>
    <div class="hitspot absolute z-20"  :style="'width:'+ boundaries.w+'; height:'+ boundaries.h+'; top:'+boundaries.t+ '; left:'+boundaries.l +'; transform: rotateZ('+ boundaries.z +'deg);'" @click="goodClick()">
        <div class=""> TEST </div>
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
                return this.$store.state.game.questionBank[this.$store.state.game.currentQuestion].hitspots[this.id].found ? true : false
            },
            questionId(){
                return this.$store.state.game.questionBank[this.$store.state.game.currentQuestion].file
            },
            boundaries(){
                 return this.$store.state.game.questionBank[this.$store.state.game.currentQuestion].hitspots[this.id].boundaries
            },
        },
        methods:{
            goodClick(){
                this.clicked ? null : this.$store.dispatch('game/questionClick', {id:this.id, label:this.label}) 
                this.$store.state.game.differencesFound == this.$store.state.game.totalDifferences ? this.$store.dispatch('game/roundEnd') : null
            }
        }
    }
</script>
