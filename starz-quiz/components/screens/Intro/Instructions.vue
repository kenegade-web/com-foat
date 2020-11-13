<template>
    <div class="relative overflow-hidden">
            <!-- May not need -->
            <div style="background-image: url('imgs/ghost-lg.jpg'); background-size: scale-down; background-repeat: no-repeat; background-position: center 10%"
                class="flex flex-col justify-center text-white h-screen">
                <div class="h-56 p-6"> <img class="mx-auto" src="imgs/starz-logo.svg" alt="STARZ logo"></div>
                <div class="spacer h-64"> </div>
                <div class="py-2 px-4">
                    <div class="px-4 w-full justify-center text-center animated fadeIn">
                        <h2 class="font-medium text-2xl pb-4">Which POWER Book II: Ghost Character Are You?</h2>
                    </div>
                    <div class="w-full justify-center text-center animated fadeIn pb-8">
                        <div class="pb-2">If you lived in the world of POWER Book II: Ghost, who would you be? A queenpin trying
                            to hold onto power? A DA willing to do anything to win? Find out with this quick quiz.</div>
                    </div>
                    <div class="w-1/2 m-auto text-center">
                        <button class="btn rounded text-red bg-white m-auto p-2" v-on:click="startQuiz"> TAKE THE QUIZ!
                        </button>
                    </div>
                </div>
            </div>
    </div>

</template>
<script>
    export default {
        props: {},
        data() {
            return {

            }
        },
        computed: {},
        watch: {

        },
        methods: {
            startQuiz() {
                this.$store.dispatch('game/startGame');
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
</style>