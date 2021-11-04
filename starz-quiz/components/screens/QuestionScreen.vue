<template>
    <div
        class="w-100 background"
        :class="{
            '': this.gameVersion == 'power',
            'bg-gradient': this.gameVersion == 'americangods',
        }"
    >
        <div
            class="
                relative
                flex flex-col flex-wrap
                mx-auto
                my-0
                text-white
                animated
                faster
                h-full
            "
            ref="frame"
            :class="{ hidden: this.$parent.gameHidden }"
        >
            <div class="text-center" v-if="!answers">
                The questions could not be loaded
            </div>
            <div class="animated fadeIn z-10" v-if="roundEnd">
                <div
                    class="
                        absolute
                        w-full
                        h-full
                        opacity-50
                        transition-opacity transition-colors
                    "
                    :class="{
                        'opacity-100 bg-gray-100': this.roundTransition,
                        'bg-gray-800': !this.roundTransition,
                    }"
                    style="transition-duration: 1s"
                ></div>
            </div>
            <div
                class="mx-auto bg-white h-full w-full"
                v-if="answers"
                style="max-width: 690px; box-shadow: 0 0 32px #ffffff52"
            >
                <div
                    class="
                        p-6
                        xl:py-12
                        md:px-10
                        text-center
                        flex
                        justify-center
                        question-container
                    "
                    :class="{
                        'bg-red': this.gameVersion == 'power',
                        'bg-purple': this.gameVersion == 'americangods',
                    }"
                >
                    <h3 class="w-3/4 text-2xl md:text-3xl">
                        {{ question.copy }}
                    </h3>
                </div>
                <div class="bg-white pt-4">
                    <img
                        class="m-auto w-full px-4 md:px-0 md:w-4/5 show-splash"
                        :src="question.file"
                    />
                </div>
                <div class="bg-white px-4 flex flex-col">
                    <ul
                        v-if="gameVersion == 'power'"
                        id="options"
                        class="
                            text-lg
                            mt-2
                            flex flex-col
                            md:flex-row md:flex-wrap
                            justify-evenly
                        "
                    >
                        <li
                            :class="{
                                'hover:bg-gray-800 cursor-pointer': clickable,
                            }"
                            class="
                                py-2
                                lg:text-2xl
                                my-2
                                md:my-2
                                lg:my-2
                                bg-black
                                text-center
                                option-li
                                border-4
                                md:w-1/2
                                px-2
                                flex flex-col
                                justify-center
                            "
                            @click="selectAnswer"
                            v-for="answer in answers"
                            :key="answer.id"
                            :id="answer.id"
                            :ref="'option-' + answer.id"
                            :value="answer.value"
                        >
                            <span class="flex-col"> {{ answer.copy }} </span>
                        </li>
                    </ul>
                    <ul
                        v-else
                        id="options"
                        class="
                            text-lg
                            mt-2
                            flex flex-col
                            md:flex-row md:flex-wrap
                            justify-evenly
                        "
                    >
                        <li
                            :class="{
                                'hover:bg-gray-800 cursor-pointer': clickable,
                            }"
                            class="
                                my-2
                                md:my-2
                                lg:my-2
                                bg-black
                                text-center
                                option-li
                                border-4
                                md:w-1/2
                                px-2
                                flex flex-col
                                justify-center
                            "
                            @click="selectAnswer"
                            v-for="answer in answers"
                            :key="answer.id"
                            :id="answer.id"
                            :ref="'option-' + answer.id"
                            :value="answer.value"
                        >
                            <span class="flex-col"> {{ answer.copy }} </span>
                        </li>
                    </ul>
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
            roundTransition: false,
            componentKey: 0,
            clickable: true,
        };
    },
    computed: {
        gameVersion() {
            return this.$store.state.game.gameVersion;
        },
        currentQuestion() {
            return this.$store.state.game.currentQuestion;
        },
        question() {
            return this.$store.state.game.questionBank[this.gameVersion][
                this.currentQuestion
            ];
        },
        answers() {
            return this.$store.state.game.questionBank[this.gameVersion][
                this.currentQuestion
            ].answers;
        },
        roundEnd() {
            console.log(
                this.$store.state.game.questionBank[this.gameVersion].length
            );
            return this.$store.state.game.gameState == "roundEnd";
        },
        outro() {
            return this.$store.state.game.gameState == "outro";
        },
    },
    watch: {
        currentQuestion: function () {
            this.componentKey += 1;
            console.log("rerender - frame");
            this.roundTransition = false;
        },
    },
    methods: {
        selectAnswer(e) {
            if (this.clickable) {
                let buttonId = e.currentTarget.id;
                console.log(buttonId);
                let payload = {
                    id: event.currentTarget.id,
                    value: event.currentTarget.value,
                };
                this.$refs["option-" + buttonId][0].classList.add("active");
                this.$store.dispatch("game/audioPlay", "button");

                setTimeout((e) => {
                    this.$refs.frame.classList.add("fadeOut");
                }, 300);
                setTimeout((e) => {
                    this.$store.dispatch("game/questionClick", payload);
                }, 600);

                setTimeout((e) => {
                    window.scrollTo(0, 0);
                    if (!this.outro) {
                        this.clickable = true;
                        this.$refs["option-" + buttonId][0].classList.remove(
                            "active"
                        );
                        this.$refs.frame.classList.add("fadeIn");
                        this.$refs.frame.classList.remove("fadeOut");
                    }
                }, 1900);
            }
            this.clickable = false;
        },
    },
};
</script>

<style lang="scss" scoped>
.option-li {
    padding-top: 1rem;
    padding-bottom: 1rem;
    &.active {
        background: #5f5f5f;
    }
    min-height: 75px;
}
@media screen and (max-height: 630px) {
    .question-container {
        padding-top: 1.5rem;
        padding-bottom: 1.5rem;
    }
    .option-li {
        font-size: 1.25rem;
        padding-top: 0.75rem;
        padding-bottom: 0.75rem;
        &.active {
            background: #5f5f5f;
        }
        span {
            font-size: 1rem;
        }
    }
    .show-splash {
        max-width: 400px;
    }
}
</style>
