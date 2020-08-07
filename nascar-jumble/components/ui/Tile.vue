<template>

    <div>
        <div class="lg:hidden bg-center bg-cover minion-text-yellow font-bold mx-2  text-2xl text-white" style="border-radius: 5px;">
        {{ letter }}
        </div>
        <div class="hidden lg:flex bg-center bg-cover border-4 border-yellow-500 font-bold mx-2 p-5 pt-6 text-2xl text-white" style="width: 65px; height: 67px;box-shadow: rgb(82, 78, 68) 0px 0px 10px;padding-top: 14px;border-radius: 5px;text-shadow: black 0px 0px 8px;">
        {{ letter }}
        </div>
    </div>

</template>

<script>
    export default {
        mounted() {
        },
        props:{
            color: String,
            letter: String,
        },
        data(){
            return{
                // letter: 'X',
            }
        },
        computed:{
            textColor(){
                if(this.color == 'red' || this.color == 'blue'){
                    return 'text-white';
                }
                return 'text-black';
            }
        }
    }
</script>
