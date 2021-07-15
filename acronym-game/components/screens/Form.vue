<template>
    <div class="form-grid">
        <div
            v-if="$parent.newHighScore"
            class="score-form w-full max-w-lg mx-auto"
        >
            <form>
                <div class="flex flex-wrap -mx-3 mb-6">
                    <div class="w-6/12 px-3">
                        <label
                            class="
                                block
                                uppercase
                                tracking-wide
                                text-white text-md text-left
                                font-bold
                                mb-2
                            "
                            for="grid-first-name"
                        >
                            First Name
                        </label>
                        <input
                            id="grid-first-name"
                            v-model.lazy="scoreModel.firstName"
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
                            placeholder="First Name"
                        />
                    </div>
                    <div class="w-6/12 px-3">
                        <label
                            class="
                                block
                                uppercase
                                tracking-wide
                                text-white text-md text-left
                                font-bold
                                mb-2
                            "
                            for="grid-last-name"
                        >
                            Last Name
                        </label>
                        <input
                            id="grid-last-name"
                            v-model.lazy="scoreModel.lastName"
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
                            placeholder="Last Name"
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
                                text-white text-md text-left
                                font-bold
                                mb-2
                            "
                            for="grid-email"
                        >
                            Work Email
                        </label>
                        <input
                            id="grid-email"
                            v-model.lazy="scoreModel.email"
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
                                text-white text-md text-left
                                font-bold
                                mb-2
                            "
                            for="grid-division"
                        >
                            Division
                        </label>
                        <select
                            id="grid-division"
                            v-model.lazy="scoreModel.division"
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
                                Select Division
                            </option>
                            <option
                                v-for="(option, i) in divisionOptions"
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
                <div class="flex flex-wrap -mx-3 mb-6">
                    <div class="w-full px-3">
                        <label
                            class="
                                block
                                uppercase
                                tracking-wide
                                text-white text-md text-left
                                font-bold
                                mb-2
                            "
                            for="grid-acronym"
                        >
                            Score
                        </label>
                        <input
                            id="grid-acronym"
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
                            :value="$parent.$parent.totalInRow"
                        />
                    </div>
                </div>
                <span v-show="error" class="error">{{ error }}</span>
                <span class="form-button"
                    ><button class="btn" @click="handleSubmit($event, 'score')">
                        Submit
                    </button></span
                >
            </form>
        </div>
        <!-- -->
        <div v-else-if="!success" class="acronym-form w-full max-w-lg">
            <form>
                <div class="flex flex-wrap -mx-3 mb-6">
                    <div class="w-6/12 px-3">
                        <label
                            class="
                                block
                                uppercase
                                tracking-wide
                                text-white text-md text-left
                                font-bold
                                mb-2
                            "
                            for="grid-first-name"
                        >
                            First Name
                        </label>
                        <input
                            id="grid-first-name"
                            v-model.lazy="acronymModel.firstName"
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
                            placeholder="First Name"
                        />
                    </div>
                    <div class="w-6/12 px-3">
                        <label
                            class="
                                block
                                uppercase
                                tracking-wide
                                text-white text-md text-left
                                font-bold
                                mb-2
                            "
                            for="grid-last-name"
                        >
                            Last Name
                        </label>
                        <input
                            id="grid-last-name"
                            v-model.lazy="acronymModel.lastName"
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
                            placeholder="Last Name"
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
                                text-white text-md text-left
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
                                text-white text-md text-left
                                font-bold
                                mb-2
                            "
                            for="grid-division"
                        >
                            Division
                        </label>
                        <div class="relative">
                            <select
                                id="grid-division"
                                v-model.lazy="acronymModel.division"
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
                                    style="
                                        color: rgba(55, 65, 81, 25%) !important;
                                    "
                                >
                                    Select Division
                                </option>
                                <option
                                    v-for="(option, i) in divisionOptions"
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
                <div class="flex flex-wrap -mx-3 mb-6">
                    <div class="w-full px-3">
                        <label
                            class="
                                block
                                uppercase
                                tracking-wide
                                text-white text-md text-left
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
                                uppercase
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
                                text-white text-md text-left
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
                                text-white text-md text-left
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
                                    style="
                                        color: rgba(55, 65, 81, 25%) !important;
                                    "
                                >
                                    Select Category
                                </option>
                                <option
                                    v-for="(option, i) in categoryOptions"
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
                <span v-show="error" class="error">{{ error }}</span>
                <span class="form-button">
                    <button
                        class="btn"
                        @click="handleSubmit($event, 'acronym')"
                    >
                        Submit
                    </button>
                </span>
            </form>
        </div>
        <div
            v-if="success"
            class="text-white text-2xl font-medium uppercase response"
        >
            {{ message }}
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            scoreModel: {
                firstName: '',
                lastName: '',
                email: '',
                division: '',
                score: this.$parent.$parent.totalInRow,
            },
            acronymModel: {
                firstName: '',
                lastName: '',
                division: '',
                acronym: '',
                definition: '',
                category: '',
            },
            categoryOptions: [
                'Potpourri',
                'Technical/Equipment',
                'Corporate',
                'Product',
                'Unknown',
            ],
            divisionOptions: [
                'Advertising',
                'Business Partners',
                'Central Divsion',
                'Corporate',
                'Headquarters',
                'Northeast Divsion',
                'Spectacor',
                'West Division',
            ],
            success: false,
            error: '',
            message: 'Thanks you for your submission.',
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
                    this.success = true
                    this.message = 'Thank you for submitting.'
                    console.log(res.data)
                })
                .catch((error) => {
                    this.success = false
                    this.message =
                        'Sorry. There was an error. Please try again.'
                    console.log(error.res.data.error)
                })
        },
        postScore() {
            this.$axios
                .post(
                    'https://foatapi.xcentercentral.com/api/highscore',
                    this.scoreModel
                )
                .then((res) => {
                    this.success = true
                    this.message = `Thank you for submitting.`
                    console.log(res.data)
                })
                .catch((error) => {
                    this.success = false
                    this.message =
                        'Sorry. There was an error. Please try again.'
                    console.log(error.res.data.error)
                })
        },
        handleSubmit(event, val) {
            event.preventDefault()
            if (val === 'acronym') {
                if (
                    this.acronymModel.firstName &&
                    this.acronymModel.lastName &&
                    this.acronymModel.email
                ) {
                    this.postAcronym()
                    this.$parent.newHighScore = false
                    this.$parent.isResponse = true
                    this.success = false
                    setTimeout(() => {
                        this.$parent.handleForm()
                    }, 3500)
                } else if (
                    (!this.acronymModel.firstName &&
                        !this.acronymModel.email) ||
                    (!this.acronymModel.lastName && !this.acronymModel.email)
                ) {
                    this.error = 'Name is Required! - Email is Required!'
                } else if (
                    !this.acronymModel.firstName ||
                    !this.acronymModel.lastName
                ) {
                    this.error = 'Name is Required!'
                } else if (!this.acronymModel.email) {
                    this.error = 'Email is Required!'
                }
            }
            if (val === 'score') {
                if (
                    this.scoreModel.firstName &&
                    this.scoreModel.lastName &&
                    this.scoreModel.email
                ) {
                    this.postScore()
                    this.$parent.newHighScore = false
                    this.$parent.isResponse = true
                    this.success = false
                    setTimeout(() => {
                        this.$parent.handleForm()
                    }, 3500)
                } else if (
                    (!this.scoreModel.firstName && !this.scoreModel.email) ||
                    (!this.scoreModel.lastName && !this.scoreModel.email)
                ) {
                    this.error = 'Name is Required! - Email is Required!'
                } else if (
                    !this.scoreModel.firstName ||
                    !this.scoreModel.lastName
                ) {
                    this.error = 'Name is Required!'
                } else if (!this.scoreModel.email) {
                    this.error = 'Email is Required!'
                }
            }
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
    margin: 4rem auto 0 auto;
}

select option:first-child {
    color: rgb(55, 65, 81) !important;
}

.form-button .btn {
    width: 100%;
    min-width: 100px;
    height: 65px;
    color: #fff;
    letter-spacing: 0.05rem;
    font-size: 1.5rem;
    line-height: 2rem;
    margin-top: 5rem;
    padding: 1rem;
    background: #e64f00;
    border: 0;
}

.error {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 3.5rem;
    padding: 1rem 0;
    margin-bottom: -4rem;
    font-size: 1.25rem;
    text-transform: uppercase;
    color: #e64f00;
}
</style>
