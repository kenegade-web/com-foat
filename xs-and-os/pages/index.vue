<template>
  <div class="my-auto mx-auto">
    <AudioModule/>
    <div :class="[currentState !== 'loading' && 'hidden']" class="h-76 flex">
      <div class="my-auto mx-auto">
        <img class="mt-3 mb-8 mx-auto max-w-sm" src="imgs/XandOs.svg" alt="" />
        <UiButton class="text-2xl uppercase"
          @click.native="
            $store.commit('game/setState', 'board'), $refs.board.shuffleCards(), $store.dispatch('audio/handleAudio',{mode:'play', audioId:'music'})
          "
        >
          Launch X's and O's 
        </UiButton>
      </div>
    </div>
    <div
      :class="[
        currentState === 'loading' && 'hidden',
        'flex space-x-2 justify-center',
      ]"
      style="height: 590px"
      v-if="currentState !=='gameover'"
    >
      <UiSideBar
        v-if="
          currentState === 'board' ||
          currentState === 'question' ||
          currentState === 'computer' ||
          currentState === 'return' ||
          currentState === 'bonus'||
          currentState === 'bonusQuestion'
        "
        class="lg:w-1/3"
      />
      <UiBoard
        ref="board"
        :class="[
          currentState !== 'board' 
          && currentState !== 'computer' 
          && currentState !== 'bonus' 
          && currentState !== 'bonusQuestion' 
          && 'hidden',
          'w-2/3 max-w-xl',
        ]"
      />
      <UiQuestion
        v-if="currentState === 'question' || currentState === 'return'"
        ref="question"
        :class="'lg:w-2/3 max-w-lg'"
      />
    </div>
    <div class="" v-if="currentState == 'gameover'">
      <div class="animate__animated animate__fadeIn border-8 border-blue-500 max-w-3xl mx-auto my-2 lg:my-12 relative pb-4 lg:pt-8 lg:pb-16">
        <img class="my-3 mx-auto md:w-1/3" src="imgs/logo.png" alt="" />
        <h1 class="font-bold text-3xl text-blue-600 text-center" v-html="this.headline"></h1>
        <p class="px-12 text-1xl text-center">{{this.bodyText}}</p>
        <UiButton class="w-40 mx-auto mt-6"
          @click.native="
             $store.commit('game/setState', 'reset')
          "
        >
        PLAY AGAIN
        </UiButton>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  data(){
    return{
      winCount:0
    }
  },
  computed: {
    ...mapState({
      currentState: (state) => state.game.currentState,
      gameState: (state) => state.game.gameState,
      answerState: (state) => state.game.answerState,
      cards: (state) => state.board.cards,
      moveCount: (state) => state.game.moveCount,
      score: (state) => state.game.score,
      gameText: (state) => state.game.gameText,
      winner: (state) => state.game.winner,
      boardState: (state) => state.board.boardState,
    }),
    headline(){
      return this.score == 300 ? 'You won 300 miles for being a XOE eXpert!' : (this.winner == 'X' ? 'You won the game, but you only earned '+this.score + ' miles.<br> Ready to try again?' : 'Well, at least you got ' +this.score + ' miles.<br>Want to give it another shot?')
    },
    bodyText(){
      return this.score == 300 ? 'Play again to test your knowledge with new and different questions about XOE. Are you up for the eXperience?' : 'Remember, you can earn up to 300 miles! So let’s take another shot and prove just how much of an XOE eXpert you can be. And don’t forget, the questions change with every game.'
    }
  },
  watch: {
    currentState(newState) {
      if (newState === 'computer') {
        this.checkBoard(this.$store.state.game.answerState)
        const availableCards = this.cards.filter((card) => card.state == null)
        const randomCard = {
          ...availableCards[
            Math.floor(Math.random() * availableCards.length)
          ],
        }
        //Set Logic for computing board state
        let cardIndex = this.cards.indexOf(this.cards.find(
          (boardCard) => boardCard.id === randomCard.id
        ))
        this.$store.commit('board/setSelectedCardPosition', cardIndex)
        this.$store.commit('board/setBoardState',{newState:'incorrect'})
        ////
        if(this.winner !== 'O' && this.winner !=='X' && this.winner !=='TIE'){
          const self = this
          setTimeout(() => {
            self.$store.commit('game/setMoveCount')
            self.$store.dispatch('board/selectRandomCard', randomCard)
            self.$store.commit('game/setState', 'board')
            self.$store.commit('game/setGameState', 'choose')
            self.checkBoard('incorrect')
          }, 5000)
        } 
      }
      if(newState === 'bonus'){
        const bonusCopy = '<strong class="font-bold text-1xl">Now, get ready for the bonus round! <br/> <br/> </strong>In the bonus round you can wager up to ' + this.score+' miles. But remember, if you get the question wrong, you lose all the miles you wagered. Good luck!'
        this.$store.commit('game/setBonus', bonusCopy)
        this.$store.commit('board/setBonusQuestion')
      }

      if (newState === 'bonusQuestion') {
        this.$store.commit('game/showBonusPrep', true)
        const self = this
        setTimeout(function () {
          self.$store.commit('game/setSelectedCard', self.$store.state.board.selectedBonusCard)
            self.$store.commit('game/setState', 'question')
            self.$store.commit('game/showBonusPrep', false)
        }, 5000)
      }
      if(newState === 'gameover'){
        this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'endGame'})
        xurealEX.gameEventOver(this.score, this.moveCount);
        this.pushGA()
      }
      if(newState === 'reset'){

        this.$store.commit('game/resetAll')
        this.$store.commit('board/setBonusQuestion')
        this.$store.commit('game/setState', 'board')
        let self = this
        setTimeout(() => {
          self.$refs.board.shuffleCards()
          self.$store.commit('board/resetCards')
          self.$store.commit('board/resetBoardState')
        }, 100);
        xurealEX.gameEventStart()
          //this.$store.commit('board/setGameState', 'choose')
      }
    },
  },
  methods:{
    resetWinCount(){
      this.winCount = 0
    },
    startGame(){
            xurealEX.gameEventStart();
    },
    pushGA(){
          let results ={
              event:'GameEnd',
              gameId:'GameEnd - X0210320',
              numCorrect: this.winner+" | "+this.moveCount,
              value:this.score,
            }
            dataLayer.push(results)
    },
    checkBoard(turnVariable){
      console.log(this.moveCount)
                 this.moveCount < 9  ? null : (this.$store.commit('game/setWinner', 'tie'), this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'game_fail'}))
                this.winCount = 0
                //////////Horizontal Checks
                for(let n=0; n<3; n++){
                    for(var i=0; i<3; i++){
                      if(this.boardState[n][i] !== turnVariable){
                          this.resetWinCount()
                          break;
                      } else{
                        this.winCount++
                      }
                      if(this.winCount == 3){
                          this.$store.commit('game/setWinner', turnVariable)
                          turnVariable === 'correct' ? this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'game_win'}) : this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'game_fail'})
                          break;
                      }
                  }
                }
                ///////////////Vertical Checks
                  for(let n=0; n<3; n++){
                    for(var i=0; i<3; i++){
                      if(this.boardState[i][n] !== turnVariable){
                        this.resetWinCount()
                            break;
                        } else{
                          this.winCount++
                        }
                        if(this.winCount == 3){
                          this.$store.commit('game/setWinner', turnVariable)
                          turnVariable === 'correct' ? this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'game_win'}) : this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'game_fail'})
                            console.log('winner')
                            break;
                        }
                    }
                  }
                  ///////////////Diagonal Checks

                  for(var i=0; i<3; i++){
                    if(this.boardState[i][i] !== turnVariable){
                      this.resetWinCount()
                          break;
                      } else{
                        this.winCount++
                      }
                      if(this.winCount == 3){
                        this.$store.commit('game/setWinner', turnVariable)
                        turnVariable === 'correct' ? this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'game_win'}) : this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'game_fail'})
                        console.log('winner')
                          break;
                      }
                  }
                  ///////////// Backwards Diagonal
                  for(var i=0; i<3; i++){
                    if(this.boardState[i][2-i] !== turnVariable){
                      this.resetWinCount()
                          break;
                      } else{
                        this.winCount++
                      }
                      if(this.winCount == 3){
                        this.$store.commit('game/setWinner', turnVariable)
                        
                        console.log('winner')
                          break;
                      }
                  }
                  this.$store.commit('game/setAnswerState', "")
            },
  }
}
</script>
