<template>
    <h1 
        class="border-4 font-bold leading-none mb-4 mt-20 pb-2 pt-3 px-12 rounded-full text-4xl text-center text-white" 
        :class="[gameState === 'Owinner' || gameState === 'tie' ? 'bg-gray-600':'bg-blue-600']" 
        v-html="sideBarBodyText">
    </h1> 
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
            responseText: (state) => state.game.responseText,
            resultHeader: (state) => state.game.resultHeader,
        })
    }
}
</script>
