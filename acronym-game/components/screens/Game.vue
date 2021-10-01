<template>
    <div class="game">
        <div class="game-grid grid grid-cols-4 text-white">
            <Meter
                :streak-progress="streakProgress"
                :streak-active="streakActive"
            />
            <Chances :chances="chances" />
            <Word :json="json" :acronym="acronym" />
            <Options :json="json" :acronym="acronym" />
        </div>
        <Background
            :json="json"
            :acronym="acronym"
            :streak-active="streakActive"
        />
        <Shapes :shapes-active="shapesActive" />
    </div>
</template>

<script>
export default {
    props: {
        streakActive: {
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
            // get length of json object -> total questions -> create array of numbers
            allWords: [
                ...Array(Object.keys(this.json).length + 1).keys(),
            ].filter((i) => i !== 0),
            chances: 3,
            inRow: 0,
            streakProgress: 0,
            shapesActive: false,
        }
    },
    computed: {
        acronym() {
            // parse currentWord number to json object name -> A010
            return 'A' + ('000' + this.currentWord).slice(-3) + ''
        },
    },
    mounted() {
        this.handleWord()
    },
    methods: {
        handleClick(event) {
            const video = this.$el.querySelector('.game-bg-video video')
            const buttons = this.$el.querySelectorAll('.option button.btn')
            const eventData = event.currentTarget.dataset.option

            if (eventData.includes(this.json[this.acronym].answer)) {
                // correct! -> if data-object matches json answer
                this.payload = {'acronym': this.json[this.acronym].word, 'category': this.json[this.acronym].category, value: 1}
                this.$store.dispatch('game/questionClick', this.payload)
                if (this.streakProgress < 9) {
                    event.srcElement.classList.add('correct')
                    video.pause()
                    setTimeout(() => {
                        event.srcElement.classList.remove('correct')
                    }, 1500)
                    setTimeout(() => {
                        this.streakProgress++
                        this.inRow++
                        this.handleWord()
                        this.handlePoints()
                        video.play()
                    }, 1000)
                } else if (this.streakProgress === 9) {
                    this.streakProgress++
                    this.streakProgress = 0
                    this.shapesActive = true
                    this.inRow++
                    this.$parent.streakActive = true
                    event.srcElement.classList.add('correct')
                    this.handlePoints()
                    setTimeout(() => {
                        event.srcElement.classList.remove('correct')
                        this.handleWord()
                    }, 1500)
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
                // incorrect!
                this.payload = {'acronym': this.json[this.acronym].word, 'category': this.json[this.acronym].category, value: 0}
                event.srcElement.classList.add('incorrect')
                this.$parent.streakActive = false
                video.pause()
                this.handleRow()
                setTimeout(() => {
                    if (this.chances > 0) {
                        this.chances--
                    } else if (this.chances === 0 && this.$parent.totalPoints !== 300) {
                        this.$parent.handleEnd('lose')
                    } else if (this.chances === 0){
                      this.$parent.handleEnd('win')
                    }
                    this.streakProgress = 0
                    this.inRow = 0
                    video.play()
                }, 1000)
                setTimeout(() => {
                    event.srcElement.classList.remove('incorrect')
                    this.handleWord()
                }, 1500)
            }
            // disable buttons
            buttons.forEach((btn) => (btn.disabled = true))
            setTimeout(() => {
                buttons.forEach((btn) => (btn.disabled = false))
            }, 1500)
        },
        handleWord() {
            const words = this.allWords
            const newWord = words[Math.floor(Math.random() * words.length)]
            this.allWords = this.allWords.filter((item) => item !== newWord)
            this.currentWord = newWord
            if (this.allWords.length <= 1) {
                // reset if no words left -> edge case ?
                this.$parent.handleEnd('win')
                // this.allWords = [...Array(114).keys()]
            }
        },
        handlePoints() {
            if (this.streakActive) {
                this.$parent.totalPoints += 10
            } else {
                this.$parent.totalPoints += 5
            }
            if (this.$parent.totalPoints >= 300) {
                this.$parent.totalPoints = 300
            }
        },
        handleRow() {
            if (this.inRow > this.$parent.totalInRow) {
                this.$parent.totalInRow = this.inRow
                console.log(this.$parent.totalInRow)
            }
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
    border-radius: 50px 4px;
    box-shadow: 0 0 60px 30px rgb(47 73 138 / 15%),
        0 0 100px 60px rgb(0 73 255 / 5%), 0 0 120px 90px rgb(255 255 255 / 10%);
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
