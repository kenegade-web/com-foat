<template>
    <div class="game">
        <div class="game-grid grid grid-cols-4 text-white">
            <Meter :progress="progress" :streak="streak" />
            <Chances :chances="chances" />
            <Word :json="json" :acronym="acronym" />
            <Options :json="json" :acronym="acronym" />
        </div>
        <Background :json="json" :acronym="acronym" :streak="streak" />
        <FunShapes :is-active="isActive" :current-shape="currentShape" />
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
            currentShape: 'sqaure',
            isActive: false,
            shapes: [
                'square',
                'pentagon',
                'hexagon',
                'circle',
                'triangle',
                'star',
                'parallelogram',
                'diamond',
                'polygon',
                'right-angle',
            ],
        }
    },
    computed: {
        // TODO: randomize
        acronym() {
            // parse currentWord number to json object name
            return 'A' + ('000' + this.currentWord).slice(-3) + ''
        },
    },
    mounted() {
        this.handleShapes()
    },
    methods: {
        handleClick(event) {
            const allPausedShapes = this.$el.querySelectorAll(
                '.game-bg-shapes li.pause'
            )
            const video = this.$el.querySelector('.game-bg-video video')
            const eventData = event.currentTarget.dataset.option
            if (eventData.includes(this.json[this.acronym].answer)) {
                // correct - if class name matches json correct answer
                if (this.progress < 9) {
                    event.srcElement.classList.add('correct')
                    video.pause()
                    setTimeout(() => {
                        event.srcElement.classList.remove('correct')
                    }, 1500)
                    setTimeout(() => {
                        this.currentWord = +this.currentWord + 1
                        this.progress++
                        video.play()
                    }, 1000)
                    // change
                } else if (this.progress === 9) {
                    this.progress++
                    this.isActive = !this.isActive
                    this.progress = 0
                    this.$parent.streak = true
                    // dev
                    this.currentWord = 1
                    // release the balloons!
                    allPausedShapes.forEach((float) => {
                        float.style.animationPlayState = 'running'
                        float.style.animationIterationCount = '1'
                    })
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
                this.$parent.streak = false
                event.srcElement.classList.add('incorrect')
                video.pause()
                setTimeout(() => {
                    event.srcElement.classList.remove('incorrect')
                }, 1500)
                setTimeout(() => {
                    this.currentWord = +this.currentWord + 1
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
        handleShapes() {
            // TODO: vueify
            let index = 1
            const allFirstShapes = this.$el.querySelectorAll(
                '.game-bg-shapes li.first'
            )
            const allActiveShapes = this.$el.querySelectorAll(
                '.game-bg-shapes li.active'
            )

            if (allActiveShapes.length) {
                // on animation end
                allActiveShapes[allActiveShapes.length - 1].onanimationend =
                    () => {
                        // reset active
                        allFirstShapes.forEach((shape) => {
                            this.isActive = false
                            shape.classList.remove('active')
                        })
                        setTimeout(() => {
                            allFirstShapes.forEach((shape) => {
                                shape.classList.add('active')
                            })
                            // change current shape
                            this.currentShape =
                                this.shapes[index++ % this.shapes.length]
                        }, 10)
                    }
            }
        },
    },
}
</script>

<style>
.game {
    position: relative;
    height: 780px;
    width: 100%;
    margin: 2.5rem 5rem;
    border-radius: 8px;
    box-shadow: 0 0 60px 30px rgb(226 226 226 / 20%),
        0 0 100px 60px rgb(0 128 255 / 25%), 0 0 120px 90px rgb(0 255 255 / 25%);
    overflow: hidden;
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
