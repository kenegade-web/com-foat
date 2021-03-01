<template>
<div class="mt-3">
    <div class="bg-gray-100 flex items-center justify-around px-2 py-2 rounded">
        <label class="pt-1 text-blue-600 uppercase">Wager Amount:</label> 
        <input type="number" class="block border-0 border-b border-blue-600 pt-1 text-2xl text-center text-gray-700 w-1/4" v-model="tempWager">  
        <label class="border-blue-600 pt-1 text-1xl text-black text-blue-600 uppercase">Miles</label>
    </div>

    <div class="mx-auto mt-5">
        <div class="text-sm text-red-600 text-center" v-if="showError">Please submit a wager amount up to {{score}}.</div>
        <UiButton
            class="w-40 mx-auto mt-2"
            @click.native="setWager()"
          >
            SUBMIT
        </UiButton>
    </div>
</div>
</template>
<script>
import { mapState } from 'vuex'

export default {
    data(){
        return {
            showError:false,
            tempWager:0
        }
    },
    computed: {
        ...mapState({
            score: (state) => state.game.score,
            wager: (state) => state.game.wager
        }),
    },
    methods:{
        setWager(){
            console.log(this.wager)
            if(this.tempWager >= 0 && this.tempWager <= this.score ){
                this.$store.commit('game/setWager',this.tempWager)
                this.$store.commit('game/setState','bonusQuestion')
            } else {
                this.showError = true
                this.tempWager = this.score
            }
        }
    }
}
</script>
