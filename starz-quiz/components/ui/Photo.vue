<template>

    <div class="relative">
        <div class="z-10 cursor-pointer bg-white">
          <div>
            <h1> TEST </h1>
              <button v-for="answer in answers" :key="answer.id" :id="answer.id" /> Test Button </button>
            <!-- <div class="hitspot bg-black absolute z-20" :class="{highlight:hitspot.clicked}" :style="'width:'+hitspot.w+'; height:'+ hitspot.h+'; top:'+hitspot.t+ '; left:'+hitspot.l +';'" @click="$set(hitspot, 'clicked', !hitspot.null); goodClick(this, hitspot.id, hitspot.label)"></div> -->
          </div>
  
           <!-- <img class="w-100 mx-auto" :src="'imgs/photos/q' + answer.id" alt="" @click="badClick"> -->
        </div>
    </div>
    
</template>

<script>
    export default {
        props:{
            version: String
        },
        mounted(){
           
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
            questionId(){
                return this.$store.state.game.questionBank[this.$store.state.game.currentQuestion].file
            },
            answers(){
                return this.$store.state.game.questionBank[this.$store.state.game.currentQuestion].answers
            },
            yOffset(){
                return this.$store.state.game.frameTop
            },
            currentQuestion(){
                return this.$store.state.game.currentQuestion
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
