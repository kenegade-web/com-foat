<template>
    <div class="form-grid">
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
                        for="grid-email"
                    >
                        Work Email
                    </label>
                    <input
                        id="grid-email"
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
                        for="grid-acronym"
                    >
                        Acronmym
                    </label>
                    <input
                        id="grid-acronym"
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
                        placeholder="ASAP"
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
                        for="grid-answer"
                    >
                        Correct Answer
                    </label>
                    <input
                        id="grid-answer"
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
                        placeholder="As Soon As Possible"
                    />
                </div>
            </div>
            <div class="flex flex-wrap -mx-3 mb-2">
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
                        for="grid-category"
                    >
                        Category
                    </label>
                    <div class="relative">
                        <select
                            id="grid-category"
                            class="
                                block
                                appearance-none
                                w-full
                                border border-gray-200
                                text-gray-700 text-2xl
                                py-4
                                px-6
                                pr-8
                                rounded
                                leading-tight
                                focus:outline-none
                                focus:bg-white
                                focus:border-gray-500
                            "
                        >
                            <option>Potpourri</option>
                            <option>Technical/Equipment</option>
                            <option>Corporate</option>
                            <option>Product</option>
                        </select>
                        <div
                            class="
                                pointer-events-none
                                absolute
                                inset-y-0
                                right-0
                                flex
                                items-center
                                px-2
                                text-gray-700 text-2xl
                            "
                        >
                            <svg
                                class="fill-current h-4 w-4"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                            >
                                <path
                                    d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"
                                />
                            </svg>
                        </div>
                    </div>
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
                score: 20,
            },
            acronymModel: {
                name: 'Ken Hall',
                email: 'ken@getrenegade.com',
                division: 'NED',
                acronym: 'ASAP',
                definition: 'As soon as possible',
                category: 'Monkeys',
            },
        }
    },
    mounted() {
        // this.highScore = this.$axios.get(
        //     'https://foatapi.xcentercentral.com/api/highscore'
        // )
    },
    methods: {
        postAcronym() {
            this.$axios.post(
                'https://foatapi.xcentercentral.com/api/acronym',
                this.acronymModel
            )
        },
        postHighScore() {
            this.$axios.post(
                'https://foatapi.xcentercentral.com/api/highscore',
                this.highscoreModel
            )
        },
        async handleSubmit(e) {
            e.preventDefault()
            const res = await this.$axios.get(
                'https://foatapi.xcentercentral.com/api/highscore'
            )
            console.log(res)
            this.postHighScore()
            this.postAcronym()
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
</style>
