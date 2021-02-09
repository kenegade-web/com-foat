<template>
<div class="mt-3">

    <div class="bg-gray-100 flex items-center justify-around px-2 py-2 rounded">
        <label class="pt-1 text-blue-600 uppercase">Wager Amount:</label> 
        <input type="number" class="block border-0 border-b border-blue-600 pt-1 text-2xl text-center text-gray-700 w-1/4" v-model="wager">  
        <label class="border-blue-600 pt-1 text-1xl text-black text-blue-600 uppercase">Miles</label>
    </div>



    <!-- <div class="flex items-center mt-4 bg-gray-100 px-2">
        <label class="uppercase text-blue-600">Wager Amount:</label>
    <input 
        type="number" 
        class="block border border-blue-600 mx-auto mt-5 pt-1 px-2 rounded text-2xl text-center text-gray-700 w-1/3" 
        v-model="wager"
    />
    </div> -->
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
            wager:Number,
            showError:false
        }
    },
    computed: {
        ...mapState({
            score: (state) => state.game.score
        }),
    },
    methods:{
        setWager(){
            if(this.wager > 0 && this.wager <= this.score ){
                this.$store.commit('game/setWager',this.wager)
                this.$store.commit('game/setState','bonusQuestion')
            } else {
                this.showError = true
                this.wager = this.score
            }
        }
    }
}
</script>
