<template>
  <div>
    <div class="mt-16 text-3xl text-center text-blue-600 font-bold">
        {{ responseText }}
    </div>
    <h1 class="mb-16 text-2xl text-center" v-html="resultHeader"/> 
    <UiButton v-if="gameState !== 'wager'"
        class="w-56 mx-auto"
        @click.native="$store.commit('game/setState', 'computer'), $store.commit('game/setGameState', 'computer')"
    >
    NEXT
    </UiButton>
    <UiButton v-else
        class="w-56 mx-auto"
        @click.native="$store.commit('game/setState', 'gameover')"
        >
        NEXT
    </UiButton>
  </div>
</template>
<script>
import { mapState } from 'vuex'
export default {
    computed:{
        ...mapState({
            gameState: (state) => state.game.gameState,
            responseText: (state) => state.game.responseText,
            resultHeader: (state) => state.game.resultHeader,
        })
    }
}
</script>
