<template>
    <div>
        <div class="high-score">
            <span class="text-white text-2xl font-bold uppercase"
                >You've got the new High Score!</span
            >
        </div>
        <form class="w-full max-w-lg">
            <div class="flex flex-wrap -mx-3 mb-6">
                <div class="w-full px-3">
                    <label
                        class="
                            block
                            uppercase
                            tracking-wide
                            text-white text-md
                            font-bold
                            mb-2
                        "
                        for="grid-name"
                    >
                        Full Name
                    </label>
                    <input
                        id="grid-name"
                        v-model.lazy="highScoreModel.name"
                        class="
                            appearance-none
                            block
                            w-full
                            text-gray-700 text-2xl
                            border border-gray-200
                            rounded
                            py-4
                            px-6
                            mb-3
                            leading-tight
                            focus:outline-none
                            focus:bg-white
                            focus:border-gray-500
                        "
                        type="email"
                        placeholder="Full Name"
                    />
                </div>
            </div>

            <div class="flex flex-wrap -mx-3 mb-6">
                <div class="w-full px-3">
                    <label
                        class="
                            block
                            uppercase
                            tracking-wide
                            text-white text-md
                            font-bold
                            mb-2
                        "
                        for="grid-email"
                    >
                        Work Email
                    </label>
                    <input
                        id="grid-email"
                        v-model.lazy="highScoreModel.email"
                        class="
                            appearance-none
                            block
                            w-full
                            text-gray-700 text-2xl
                            border border-gray-200
                            rounded
                            py-4
                            px-6
                            mb-3
                            leading-tight
                            focus:outline-none
                            focus:bg-white
                            focus:border-gray-500
                        "
                        type="email"
                        placeholder="myname@email.com"
                    />
                </div>
            </div>

            <div class="flex flex-wrap -mx-3 mb-6">
                <div class="w-full px-3">
                    <label
                        class="
                            block
                            uppercase
                            tracking-wide
                            text-white text-md
                            font-bold
                            mb-2
                        "
                        for="grid-division"
                    >
                        Division
                    </label>
                    <input
                        id="grid-division"
                        v-model.lazy="highScoreModel.division"
                        class="
                            appearance-none
                            block
                            w-full
                            text-gray-700 text-2xl
                            border border-gray-200
                            rounded
                            py-4
                            px-6
                            mb-3
                            leading-tight
                            focus:outline-none
                            focus:bg-white
                            focus:border-gray-500
                        "
                        type="text"
                        placeholder="NED"
                    />
                </div>
            </div>
            <div class="flex flex-wrap -mx-3 mb-6">
                <div class="w-full px-3">
                    <label
                        class="
                            block
                            uppercase
                            tracking-wide
                            text-white text-md
                            font-bold
                            mb-2
                        "
                        for="grid-acronym"
                    >
                        Score
                    </label>
                    <input
                        id="grid-acronym"
                        v-model.lazy="highscoreModel.score"
                        disabled
                        class="
                            appearance-none
                            block
                            w-full
                            text-gray-700 text-2xl
                            border border-gray-200
                            rounded
                            py-4
                            px-6
                            mb-3
                            leading-tight
                            focus:outline-none
                            focus:bg-white
                            focus:border-gray-500
                        "
                        type="text"
                        :placeholder="$parent.totalInRow + ' in a row'"
                    />
                </div>
            </div>
            <span class="form-button"
                ><button class="btn" @click="handleSubmit">Submit</button></span
            >
        </form>
    </div>
</template>

<script>
export default {
    data() {
        return {
            highScore: Number,
            highscoreModel: {
                name: 'Ken Hall',
                email: 'ken@getrenegade.com',
                division: 'NED',
                score: 62,
            },
        }
    },
    methods: {
        postHighScore() {
            this.$axios
                .post(
                    'https://foatapi.xcentercentral.com/api/highscore',
                    this.highscoreModel
                )
                .then((res) => {
                    console.log(res.data)
                })
                .catch((error) => {
                    console.log(error.res.data.error)
                })
        },
        handleSubmit(e) {
            e.preventDefault()
            this.postHighScore()
        },
    },
}
</script>

<style lang="scss" scoped>
.form-grid {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 600px;
    margin: 0 auto;
}

select option:first-child {
    color: rgb(55, 65, 81) !important;
}

.form-button .btn {
    width: 100%;
    min-width: 100px;
    height: 80px;
    letter-spacing: -0.05rem;
    font-size: 1.8rem;
    color: #fff;
    margin-top: 5rem;
    background: #e64f00;
    border: 0;
}
.high-score {
    height: 120px;
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>
