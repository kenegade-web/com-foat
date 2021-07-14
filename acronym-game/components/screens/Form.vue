<template>
    <div class="form-grid">
        <form v-if="$parent.newHighScore" class="w-full max-w-lg">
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
                        for="grid-definition"
                    >
                        Correct Definition
                    </label>
                    <input
                        id="grid-definition"
                        v-model.lazy="acronymModel.definition"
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
                            v-model="acronymModel.category"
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
                            <option
                                value=""
                                disabled
                                selected
                                style="color: rgba(55, 65, 81, 25%) !important"
                            >
                                Select Category
                            </option>
                            <option
                                v-for="(option, i) in options"
                                :key="i"
                                :value="option"
                            >
                                {{ option }}
                            </option>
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

        <form v-else class="w-full max-w-lg">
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
                        v-model.lazy="acronymModel.name"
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
                        v-model.lazy="acronymModel.email"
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
                        v-model.lazy="acronymModel.division"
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
                        Acronym
                    </label>
                    <input
                        id="grid-acronym"
                        v-model.lazy="acronymModel.acronym"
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
                        for="grid-definition"
                    >
                        Correct Definition
                    </label>
                    <input
                        id="grid-definition"
                        v-model.lazy="acronymModel.definition"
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
                            v-model="acronymModel.category"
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
                            <option
                                value=""
                                disabled
                                selected
                                style="color: rgba(55, 65, 81, 25%) !important"
                            >
                                Select Category
                            </option>
                            <option
                                v-for="(option, i) in options"
                                :key="i"
                                :value="option"
                            >
                                {{ option }}
                            </option>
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
                score: 62,
            },
            acronymModel: {
                name: '',
                email: '',
                division: '',
                acronym: '',
                definition: '',
                category: '',
            },
            options: [
                'Potpourri',
                'Technical/Equipment',
                'Corporate',
                'Product',
                'Unknown',
            ],
        }
    },
    methods: {
        postAcronym() {
            this.$axios
                .post(
                    'https://foatapi.xcentercentral.com/api/acronym',
                    this.acronymModel
                )
                .then((res) => {
                    console.log(res.data)
                })
                .catch((error) => {
                    console.log(error.res.data.error)
                })
        },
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
</style>
