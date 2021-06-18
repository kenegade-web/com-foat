<template>
    <div class="intro">
        <div class="intro-logo text-white">
            <span
                v-for="(letter, i) in title.split('')"
                :key="letter + i"
                class="floating letter"
                >{{ letter }}</span
            >
        </div>
        <div
            v-show="isIntro"
            class="intro-grid grid grid-rows-2 text-white py-14 my-1"
        >
            <div class="intro-copy">
                <p class="subtitle">{{ subtitle }}</p>
                <p class="copy">
                    {{ copy1 }}
                </p>
                <p class="copy">
                    {{ copy2 }}
                </p>
            </div>
            <div class="intro-button mt-16">
                <button class="btn" @click="isIntro = false">next</button>
            </div>
        </div>
        <div v-show="!isIntro" class="intro-grid grid grid-rows-2 text-white">
            <div class="steps">
                <div class="step-1 grid grid-rows-3"></div>
                <div class="step-2 grid grid-rows-3"></div>
                <div class="step-3 grid grid-rows-3"></div>
            </div>

            <div class="intro-button">
                <button
                    class="btn text-white mt-8"
                    @click="$parent.handleIntro"
                >
                    next
                </button>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            title: 'Acronymble',
            subtitle: 'Are you Acronymble or Acronot?',
            copy1: 'An acronym is an abbreviation formed from this first letters or parts of other words, like FBI or ASAP.',
            copy2: 'Can you correctly guess the definition for Comcast acronyms and other terms to earn up to 300 miles?',
            isIntro: true,
        }
    },
}
</script>

<style lang="scss">
.intro {
    font-family: 'XfinityBrownWeb Bold Web', sans-serif;
}

.intro-logo {
    display: flex;
    justify-content: center;
    align-items: center;
    text-transform: uppercase;
    text-shadow: 4px 4px 8px rgb(21 28 83 / 50%);
}

.intro-logo .letter {
    font-size: 4rem;
    line-height: 12rem;
    margin: 0;
    @media (min-width: 640px) {
        font-size: 5rem;
    }
    @media (min-width: 768px) {
        font-size: 6rem;
    }
    @media (min-width: 1024px) {
        font-size: 9rem;
    }
}

.intro-logo .letter:first-child {
    margin-top: -1.25rem;
    font-size: 6.5rem;
    @media (min-width: 640px) {
        font-size: 7.5rem;
    }
    @media (min-width: 768px) {
        font-size: 8.5rem;
    }
    @media (min-width: 1024px) {
        font-size: 11.5rem;
    }
}

.intro-copy {
    font-family: 'XfinityBrownWeb Regular Web', sans-serif;
    margin-top: -5rem;
}

.subtitle {
    font-size: 3.35rem;
    padding-bottom: 3rem;
}

.copy {
    font-size: 1.75rem;
    width: 80%;
    margin: 0 10%;
    padding-bottom: 2rem;
}

.intro-grid {
    justify-content: center;
    align-items: center;
    width: 100%;
}

.intro-button {
    display: flex;
    align-items: center;
}

.intro-button .btn {
    width: 70%;
    margin: 0 15%;
    letter-spacing: 0.15rem;
    font-size: 2rem;
    padding: 1rem;
    background: #e64f00;
    border: 0;
}

.steps {
    display: flex;
    justify-content: center;
    flex-direction: column;
    padding: 0.6rem 120px;
    @media (min-width: 1024px) {
        flex-direction: row;
    }
}

.step-1,
.step-2,
.step-3 {
    width: 300px;
    height: 300px;
    background: white;
    margin: 10px;
    border-radius: 8px;
}
</style>
