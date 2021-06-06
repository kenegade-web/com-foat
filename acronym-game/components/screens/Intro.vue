<template>
    <div class="intro">
        <div v-show="isIntro" class="intro-grid grid grid-rows-4 text-white">
            <span class="intro-logo">
                <span
                    v-for="(letter, i) in title.split('')"
                    :key="letter + i"
                    class="floating letter"
                    >{{ letter }}</span
                ></span
            >
            <span class="copy">
                <p>{{ copy1 }}</p></span
            ><span class="copy">
                <p>{{ copy2 }}</p></span
            >
            <span class="cta"
                ><button class="btn" @click="isIntro = false">
                    next
                </button></span
            >
        </div>
        <div v-show="!isIntro" class="instructions">
            <div class="steps">
                <div class="step-1 grid grid-rows-3"></div>
                <div class="step-2 grid grid-rows-3"></div>
                <div class="step-3 grid grid-rows-3"></div>
            </div>

            <span class="cta"
                ><button
                    class="btn text-white mt-8"
                    @click="$parent.handleScreen"
                >
                    next
                </button></span
            >
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            title: 'Acronymble',
            copy1: 'An acronym is an abbreviation formed from this first letters or parts of other words, like FBI or ASAP.',
            copy2: 'Can you correctly guess the definition for Comcast acronyms and other terms to earn up to 300 miles?',
            isIntro: true,
        }
    },
}
</script>

<style>
.intro-logo {
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: 'XfinityBrownWeb Bold Web', sans-serif;
    font-size: 9rem;
    text-transform: uppercase;
    text-shadow: 4px 4px 8px rgb(21 28 83 / 50%);
}

.intro-logo .letter {
    font-family: 'XfinityBrownWeb Bold Web', sans-serif;
    margin: 0;
}

.copy {
    font-size: 1.5rem;
}

.intro-grid {
    justify-content: center;
    align-items: center;
    padding: 5%;
}
.cta .btn {
    margin: 5%;
}

.steps {
    display: flex;
    justify-content: center;
}

.step-1,
.step-2,
.step-3 {
    width: 300px;
    height: 500px;
    background: white;
    margin: 10px;
    border-radius: 8px;
}

@media (max-width: 1024px) {
    .steps {
        flex-direction: column;
    }

    .step-1,
    .step-2,
    .step-3 {
        width: 500px;
        height: 300px;
        background: white;
        margin: 10px;
        border-radius: 8px;
    }
}
</style>
