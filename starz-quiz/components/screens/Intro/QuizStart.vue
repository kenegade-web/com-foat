<template>
    <div class="relative h-full ">
            <!-- May not need -->
            <div v-if="gameVersion=='power'" style="background-image: url('imgs/ghost-lg.jpg'); background-size: scale-down; background-repeat: no-repeat; background-position: center 18%"
                class="bg-image flex flex-wrap justify-center text-white h-full">
                <div class="w-full">
                    <img class="mx-auto flex-1 pt-4" src="imgs/starz-logo.svg" alt="STARZ logo">
                </div>
                <div class="spacer h-65"> </div>
                <div class="mt-16 px-4 md:px-12">
                    <div class="px-4 w-full justify-center animated fadeIn">
                        <h2 class="mt-12 font-medium text-3xl pb-4 text-center" style="text-shadow: 0 2px 6px black;">Which POWER Book II: Ghost Character Are You?</h2>
                    </div>
                    <div class="w-full justify-center animated fadeIn pb-8 text-1xl">
                        <div class="pb-2">If you lived in the world of POWER Book II: Ghost, who would you be? A queenpin trying
                            to hold onto power? A DA willing to do anything to win? Find out with this quick quiz.</div>
                    </div>
                    <div class="md:w-1/2 m-auto text-center mb-10">
                        <button class="btn rounded text-red bg-white m-auto px-8 py-3" v-on:click="startQuiz"> TAKE THE QUIZ!
                        </button>
                    </div>
                </div>
            </div>
            <div v-else style="background-image: url('imgs/ghost-lg.jpg'); background-size: scale-down; background-repeat: no-repeat; background-position: center 18%"
                class="bg-image flex flex-wrap justify-center text-white h-full">
                <div class="w-full">
                    <img class="mx-auto flex-1 pt-4" src="imgs/starz-logo.svg" alt="STARZ logo">
                </div>
                <div class="spacer h-65"> </div>
                <div class="mt-16 px-4 md:px-12">
                    <div class="px-4 w-full justify-center animated fadeIn">
                        <h2 class="mt-12 font-medium text-3xl pb-4 text-center" style="text-shadow: 0 2px 6px black;">AMERICAN GODS</h2>
                    </div>
                    <div class="w-full justify-center animated fadeIn pb-8 text-1xl">
                        <div class="pb-2">Amercian Gods stuff</div>
                    </div>
                    <div class="md:w-1/2 m-auto text-center mb-10">
                        <button class="btn rounded text-red bg-white m-auto px-8 py-3" v-on:click="startQuiz"> TAKE THE QUIZ!
                        </button>
                    </div>
                </div>
            </div>
            
    </div>

</template>
<script>
    export default {
        props: {},
        mounted(){
            this.$store.dispatch('game/audioPlay', 'music');
        },
        data() {
            return {

            }
        },
        computed: {
            gameVersion(){
                return this.$store.state.game.gameVersion
            }
        },
        watch: {

        },
        methods: {
            startQuiz() {
                this.$store.dispatch('game/startGame');
                window.scrollTo(0,0);

            }
        }
    }
</script>
<style lang="scss" scoped>
    @media screen and (max-height:480px) {
        .instructions {
            max-width: 1800px;
        }
    }

    @media screen and (max-height:600px) {
        .instructions {
            max-width: 270px;
        }
    }
    .bg-image{
     background-size: contain;
    }
    @media screen and (min-width:500px){
        .bg-image{
            background-size: cover;
        }
    }
</style>