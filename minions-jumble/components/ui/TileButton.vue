<template>

    <button v-bind:class="{ hidden: usedTile }" :disabled="usedTile" v-on:click="updateAnswer()" class="bg-center bg-cover border-4 border-yellow-500 font-bold mx-2 p-5 pt-6 text-2xl text-white" style="width: 65px; height: 67px;box-shadow: rgb(82, 78, 68) 0px 0px 10px;padding-top: 14px;border-radius: 5px;text-shadow: black 0px 0px 8px;">
       {{ letter }}
    </button>

</template>

<script>
    export default {
        mounted() {
        },
        props:{
            letter: String,
            color: String
        },
        data(){
            return{
                usedTile: false,
            }
        },
        computed:{
            textColor(){
                if(this.color == 'red' || this.color == 'blue'){
                    return 'text-white';
                }
                return 'text-black';
            }
        },
        methods:{
            updateAnswer(){
                console.log('update answer');
                this.$parent.updateTiles(this.letter);
                this.usedTile = true;
            }
        },
    }
</script>
