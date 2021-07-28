<template>
    <div class="intro">
        <div v-show="isIntro" class="intro-grid grid grid-rows-3 text-white">
            <div class="intro-logo text-white">
                <span
                    v-for="(letter, i) in title.split('')"
                    :key="letter + i"
                    class="floating letter"
                    >{{ letter }}</span
                >
            </div>
            <div class="intro-copy">
                <p class="subtitle">{{ subtitle }}</p>
                <p class="copy" v-html="copy1"></p>
                <p class="copy" v-html="copy2"></p>
            </div>
            <div class="intro-button">
                <button class="btn" @click="isIntro = false">next</button>
            </div>
        </div>
        <div v-show="!isIntro" class="intro-grid grid grid-rows-3 text-white">
            <div class="intro-logo text-white">
                <span
                    v-for="(letter, i) in title.split('')"
                    :key="letter + i"
                    class="floating letter"
                    >{{ letter }}</span
                >
            </div>
            <div class="steps">
                <div
                    class="step-1 vivify duration-400"
                    :class="{ fadeIn: !isIntro }"
                >
                    <img src="~/assets/imgs/step-shdw.png" alt="step one" />
                    <img src="~/assets/imgs/step-1.png" alt="step one" />
                </div>
                <div
                    class="step-2 vivify duration-400 delay-200"
                    :class="{ fadeIn: !isIntro }"
                >
                    <img src="~/assets/imgs/step-shdw.png" alt="step three" />
                    <img src="~/assets/imgs/step-2.png" alt="step two" />
                </div>
                <div
                    class="step-3 vivify duration-400 delay-400"
                    :class="{ fadeIn: !isIntro }"
                >
                    <img src="~/assets/imgs/step-shdw.png" alt="step three" />
                    <img src="~/assets/imgs/step-3.png" alt="step three" />
                </div>
            </div>

            <div class="intro-button">
                <button class="btn text-white" @click="$parent.handleIntro">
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
            copy1: 'An acronym is an abbreviation formed from this first letters or parts of other words, like <strong>FBI</strong> or <strong>ASAP</strong>. At Comcast, we have a lot of acronyms.  It can be a bit overwhelming, so we created this activity to help you get more familiar with them.  Plus, you can earn up to <strong>300 MILES</strong>!',
            copy2: 'Test your skills and you\'ll even have a chance to submit your own acronyms for us to use in the future!',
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
    align-items: flex-end;
    height: 125px;
    margin: 50px 0 0 0;
    text-transform: uppercase;
    text-shadow: 4px 4px 8px rgb(21 28 83 / 35%);
    @media (min-width: 1024px) {
        margin: 0 0 50px 0;
    }
}

.intro-logo .letter {
    font-size: 4rem;
    height: 125px;
    line-height: 12rem;
    height: auto;
    @media (min-width: 640px) {
        font-size: 5rem;
    }
    @media (min-width: 768px) {
        font-size: 6rem;
    }
    @media (min-width: 1024px) {
        font-size: 9rem;
        height: auto;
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
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    width: 100%;
    @media (min-width: 1024px) {
        display: grid;
        height: 80vh;
        min-height: 850px;
    }
}

.intro-button {
    height: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 5rem 0 3rem 0;
}

.intro-button .btn {
    width: 70%;
    min-width: 325px;
    max-width: 450px;
    height: 65px;
    letter-spacing: 0.15rem;
    font-size: 1.6rem;
    line-height: 2rem;
    padding: 1.5rem 1rem 1rem 1rem;
    background: #e64f00;
    border: 0;
}

.steps {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    height: auto;
    margin-bottom: 35px;
    padding: 0.6rem 120px;
    @media (min-width: 1024px) {
        flex-direction: row;
        height: 400px;
    }
}

.step-1,
.step-2,
.step-3 {
    width: 300px;
    height: 378px;
    background: white;
    padding: 15px 15px 25px 15px;
    margin: 25px 50px;
    border-radius: 8px;
    box-shadow: 0px 4px 18px rgb(21 28 83 / 40%);
    &:first-child {
        @media (min-width: 1024px) {
            margin-left: 0;
        }
    }
    &:last-child {
        @media (min-width: 1024px) {
            margin-right: 0;
        }
    }
    img {
        position: absolute;
        width: 286px;
        height: 348px;
        margin: 7px 0 0 -7px;
        &:first-child {
            opacity: 0.8;
            width: 284px;
            height: 362px;
            margin: -7px 0 0 -7px;
        }
    }
}
</style>
