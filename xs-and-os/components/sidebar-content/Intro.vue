<template>

    <div> <!--- Introduction -->
        <span v-html="sideBarBodyText"></span>
        <UiButton
        class="w-56 mx-auto mt-16"
        @click.native="gameStart" v-if="gameState == 'instructions'"
        >
        LET'S PLAY
        </UiButton>
        <UiButton
        class="w-56 mx-auto mt-8"
        @click.native="$store.commit('game/setGameState','instructions')" v-else
        >
        NEXT
        </UiButton>
    </div>  <!--- ///Introduction -->
</template>
<script>
import { mapState } from 'vuex'
export default {
    props:{
        sideBarBodyText:String
    },
    computed:{
        ...mapState({
            gameState: (state) => state.game.gameState,
        })
    },
    methods:{
        gameStart(){
            // xurealEX.gameEventStart()
            this.$store.commit('game/setGameState','choose')
        }
    }
}
</script>
