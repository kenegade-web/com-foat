<template>
<div>
    <div class=""  v-if="!showBonusPrep && gameState === 'wager'">
        <div v-html="sideBarBodyText"></div>
        <SidebarWager/>
    </div>
    <div class="" v-else>
        <h1 class="font-bold mb-4 mt-16 text-2xl text-blue-600 text-center">Preparing Bonus Question</h1> 
        <div class="mx-auto flex" v-if="showBonusPrep">
            <svg
            class="mx-auto animate-spin h-12 w-12 text-blue-700"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            >
            <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
            ></circle>
            <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
            </svg>
        </div>
    </div>

</div>
</template>
<script>
import { mapState } from 'vuex'
export default {
    props:{
        sideBarBodyText:String
    },
    computed:{
        ...mapState({      
            currentState: (state) => state.game.currentState,
            gameState: (state) => state.game.gameState,
            showBonusPrep: (state) => state.game.showBonusPrep,
            bonusQuestion: (state) => state.board.selectedBonusQuestion.statement,
        })
    }
}
</script>
