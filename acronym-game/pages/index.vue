<template>
  <div class="game">
    <div class="game-grid grid grid-cols-4 text-white">
      <span class="col-span-2">
        <Meter :progress="progress" :streak="streak" />
      </span>
      <span class="col-span-2">
        <Chances :chances="chances" />
      </span>
      <span class="current-word col-span-4">
        <span v-for="letter in letters" :key="letter" class="floating letter">{{
          letter
        }}</span></span
      >
      <span class="option-1 col-span-4 2xl:col-span-2"
        ><button
          class="btn gradient floating-buttons"
          :class="word.option1"
          @click="handleClick"
          v-text="word.option1"
        ></button
      ></span>
      <span class="option-2 col-span-4 2xl:col-span-2"
        ><button
          class="btn gradient floating-buttons"
          :class="word.option2"
          @click="handleClick"
          v-text="word.option2"
        ></button
      ></span>
    </div>
    <div class="game-bg-video">
      <video playsinline="" autoplay="" loop="" muted="" nocontrols="">
        <source src="@/assets/imgs/color-blend.mp4" type="video/mp4" />
      </video>
    </div>
    <div class="game-bg-tile"></div>
    <div class="game-bg-plane floating-plane">
      <transition name="fade">
        <span v-show="streak" class="message">
          <span class="message-scroll">{{ streakText.repeat(12) }}</span>
        </span>
      </transition>
    </div>
    <FunShapes :is-active="isActive" :current-shape="currentShape" />
  </div>
</template>

<script>
import json from '../content/questions.json'
export default {
  data() {
    return {
      word: json.questions.A001,
      letters: json.questions.A001.word.split(''),
      chances: 3,
      progress: 4,
      level: 0,
      streak: false,
      streakText: 'your on a streak! ... points are doubled! ... ',
      currentShape: 'sqaure',
      isActive: false,
      shapes: [
        'square',
        'circle',
        'hexagon',
        'pentagon',
        'triangle',
        'star',
        'parallelogram',
        'diamond',
        'polygon',
        'right-angle',
      ],
    }
  },
  mounted() {
    this.handleShapes()
  },
  methods: {
    handleClick(event) {
      // TODO: move to FunShapes
      const allPausedShapes = this.$el.querySelectorAll(
        '.game-bg-shapes li.pause'
      )
      const video = this.$el.querySelector('.game-bg-video video')
      const eventClass = event.srcElement.className

      if (eventClass.includes(this.word.answer)) {
        // correct - if class name matches json correct answer
        if (this.progress < 10) {
          this.progress++
        } else if (this.progress === 10) {
          this.streak = true
          this.isActive = !this.isActive
          this.progress = 0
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
          setTimeout(() => {
            this.streak = false
          }, 15000)
        }
      } else {
        // incorrect
        console.log('incorrect')
        if (this.chances > 0) {
          this.chances--
        } else if (this.chances === 0) {
          this.chances = 3
        }
      }
    },
    handleShapes() {
      let index = 1
      const allFirstShapes = this.$el.querySelectorAll(
        '.game-bg-shapes li.first'
      )
      const allActiveShapes = this.$el.querySelectorAll(
        '.game-bg-shapes li.active'
      )
      // on animation end
      allActiveShapes[allActiveShapes.length - 1].onanimationend = () => {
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
          this.currentShape = this.shapes[index++ % this.shapes.length]
        }, 10)
      }
    },
  },
}
</script>

<style>
.current-word {
  font-family: 'XfinityBrownWeb Bold Web', sans-serif;
  text-transform: uppercase;
  font-size: 15rem;
  letter-spacing: 0.5rem;
  text-shadow: 4px 4px 8px rgb(21 28 83 / 50%);
  display: flex;
  justify-content: center;
  align-items: center;
}

.game {
  height: 680px;
  width: 100%;
  margin: 2.5rem 5rem;
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 0 60px 30px rgb(226 226 226 / 20%),
    0 0 100px 60px rgb(0 128 255 / 25%), 0 0 120px 90px rgb(0 255 255 / 25%);
}

.game-grid {
  position: relative;
  align-items: center;
  z-index: 20;
  height: 100%;
}

.game-bg-tile {
  top: 0px;
  right: 0px;
  bottom: 0px;
  left: 0px;
  position: absolute;
  height: 100%;
}

.game-bg-tile {
  background: url('@/assets/imgs/texture.png') repeat 0 0;
  background-size: 100px;
  animation: bg-scrolling 10s infinite;
  animation-timing-function: linear;
  width: 100%;
  opacity: 0.15;
  transform: rotate(6deg);
}

.game-bg-plane {
  height: 400px;
  background-color: rgb(255 255 255 / 98%);
  bottom: -200px;
  position: absolute;
  width: 150%;
  transform: rotate(3deg);
  left: -25%;
  right: -25%;
  box-shadow: -4px -4px 20px rgb(21 28 83 / 20%);
}

button.btn {
  font-size: 2.6rem;
  font-weight: bold;
  letter-spacing: 0.05em;
  border: 2px solid #06489e;
  text-transform: uppercase;
  padding: 0.8rem;
  margin-bottom: 1rem;
  border-radius: 10px;
  width: 90%;
}

.gradient {
  background: linear-gradient(180deg, #0853b4, #1765cc);
}

button:focus {
  outline: none;
}

.chances {
  display: flex;
  justify-content: flex-end;
  margin-right: 5%;
}

.letter {
  display: block;
  margin: 0 15px;
}

.game-bg-video {
  position: absolute;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
}

.game-bg-video video {
  max-width: 150%;
}

.message {
  position: relative;
  top: -42px;
  overflow-x: hidden;
  border: 4px solid white;
  border-left: 0;
  border-right: 0;
  transform: rotate(3deg);
}

.message-scroll {
  position: absolute;
  font-size: 2rem;
  line-height: 2.5rem;
  text-transform: uppercase;
  font-weight: bold;
  font-style: italic;
  white-space: nowrap;
  will-change: transform;
  color: #fff;
  animation: marquee 38s linear infinite;
  text-shadow: 4px 4px 12px rgb(21 28 83 / 35%);
  background: rgb(6 72 158 / 30%);
}

@keyframes marquee {
  from {
    transform: translateX(-50%);
  }
  to {
    transform: translateX(-100%);
  }
}
</style>
