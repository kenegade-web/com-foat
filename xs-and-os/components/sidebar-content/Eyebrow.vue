<template>
<div class="">
    <div class="text-sm mt-3 mb-0 text-blue font-bold uppercase" v-html="eyebrowText"></div>
    <div v-if="currentState ==='question'" class="text-sm mt-0 mb-1" v-html="title"></div>
</div>
</template>
<script>
import { mapState } from 'vuex'
export default {
    computed:{
        ...mapState({
            currentState: (state) => state.game.currentState,
            gameState: (state) => state.game.gameState,
            eyebrow: (state) => state.game.eyebrowText,
            title: (state) => state.game.selectedCard.card.title,
            fullname: (state) => state.game.selectedCard.card.fullname,
        }),
        eyebrowText(){
            return this.currentState === 'question' ? this.eyebrow[this.gameState] + " FOR " + this.fullname : this.eyebrow[this.gameState]
        },
    }
}
</script>
