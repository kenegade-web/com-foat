<template>
    <div class="game">
        <div class="game-grid grid grid-cols-4 text-white">
            <Meter :progress="progress" :streak="streak" />
            <Chances :chances="chances" />
            <Word :json="json" :acronym="acronym" />
            <Options :json="json" :acronym="acronym" />
        </div>
        <Background :json="json" :acronym="acronym" :streak="streak" />
        <Shapes :shapes-active="shapesActive" />
    </div>
</template>

<script>
export default {
    props: {
        streak: {
            type: Boolean,
            default: false,
        },
        json: {
            type: Object,
            default() {
                return {}
            },
        },
    },
    data() {
        return {
            currentWord: 1,
            chances: 3,
            progress: 0,
            shapesActive: false,
        }
    },
    computed: {
        acronym() {
            // parse currentWord number to json object name
            return 'A' + ('000' + this.currentWord).slice(-3) + ''
        },
    },
    mounted() {
        this.currentWord = this.randomWord()
    },
    methods: {
        handleClick(event) {
            const video = this.$el.querySelector('.game-bg-video video')
            const eventData = event.currentTarget.dataset.option
            if (eventData.includes(this.json[this.acronym].answer)) {
                // correct - if class name matches json answer
                if (this.progress < 9) {
                    event.srcElement.classList.add('correct')
                    video.pause()
                    setTimeout(() => {
                        event.srcElement.classList.remove('correct')
                    }, 1500)
                    setTimeout(() => {
                        this.currentWord++
                        this.progress++
                        video.play()
                    }, 1000)
                    // change
                } else if (this.progress === 9) {
                    this.progress++
                    this.shapesActive = true
                    this.progress = 0
                    this.$parent.streak = true
                    // video speed up
                    video.playbackRate = 6
                    // video slow down
                    setTimeout(() => {
                        video.playbackRate = 3
                    }, 4000)
                    setTimeout(() => {
                        video.playbackRate = 1
                    }, 5000)
                }
            } else {
                // incorrect
                event.srcElement.classList.add('incorrect')
                this.$parent.streak = false
                video.pause()
                setTimeout(() => {
                    event.srcElement.classList.remove('incorrect')
                }, 1500)
                setTimeout(() => {
                    this.currentWord = this.randomWord()
                    video.play()
                    if (this.chances > 0) {
                        this.chances--
                    } else if (this.chances === 0) {
                        // dev
                        this.chances = 3
                    }
                }, 1000)
            }
        },
        randomWord() {
            return Math.floor(Math.random() * 114)
        },
    },
}
</script>

<style lang="scss">
.game {
    position: relative;
    width: 100%;
    min-width: 555px;
    margin: 1.25rem;
    height: 760px;
    border-radius: 8px;
    box-shadow: 0 0 60px 30px rgb(226 226 226 / 20%),
        0 0 100px 60px rgb(0 128 255 / 25%), 0 0 120px 90px rgb(0 255 255 / 25%);
    overflow: hidden;
    @media (min-width: 768px) {
        font-size: 11rem;
    }
    @media (min-width: 1200px) {
        height: 780px;
        margin: 2.5rem 5rem;
    }
}

.game-grid {
    position: relative;
    height: 100%;
    z-index: 20;
}

.message {
    position: absolute;
    height: 50px;
    width: 100%;
    top: 0;
    overflow-x: hidden;
}

.message-scroll {
    position: absolute;
    background: rgb(6 72 158 / 30%);
    color: #fff;
    font-size: 2rem;
    line-height: 2.5rem;
    font-weight: bold;
    font-style: italic;
    text-transform: uppercase;
    white-space: nowrap;
    will-change: transform;
    text-shadow: 4px 4px 12px rgb(21 28 83 / 35%);
    animation: marquee 1800s linear infinite;
}

.gradient {
    background: linear-gradient(180deg, #0853b4, #1765cc);
}
</style>
