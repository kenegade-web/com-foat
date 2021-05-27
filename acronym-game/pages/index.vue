<template>
  <div class="container">
    <div class="game">
      <div class="game-grid grid grid-cols-4 gap-4 text-white">
        <span class="col-span-2">
          <Meter :progress="progress" />
        </span>
        <span class="col-span-2">
          <Chances :chances="chances" />
        </span>
        <span class="current-word col-span-4">
          <span
            v-for="letter in question"
            :key="letter"
            class="floating letter"
            >{{ letter }}</span
          ></span
        >
        <span class="option-1 col-span-4 lg:col-span-2"
          ><button
            @click="handleClick"
            class="btn bg-gradient"
            :class="answer.a1"
          >
            {{ answer.a1 }}
          </button></span
        >
        <span class="option-2 col-span-4 lg:col-span-2"
          ><button
            @click="handleClick"
            class="btn bg-gradient"
            :class="answer.a2"
          >
            {{ answer.a2 }}
          </button></span
        >
      </div>
      <!-- <div class="game-bg-gradient"></div> -->
      <div id="bgvid">
        <video playsinline="" autoplay="" loop="" muted="" nocontrols="">
          <source
            src="https://brand.xfinity.com/video/color-blend.mp4"
            type="video/mp4"
          />
        </video>
      </div>
      <div class="game-bg-tile"></div>
      <div class="game-bg-plane floating-plane"></div>
    </div>
  </div>
</template>

<script>
import json from '../content/questions.json'
export default {
  data() {
    return {
      question: json.questions.word01.q0.split(''),
      answer: json.questions.word01,
      chances: 3,
      progress: 4,
    }
  },
  methods: {
    handleClick(event) {
      if (event.srcElement.className.includes(this.answer.aa)) {
        console.log('correct')
        if (this.progress < 10) {
          this.progress++
        } else if (this.progress === 10) {
          // change level (colors / patterns) reset to 0
          this.progress = 0
        }
      } else {
        console.log('incorrect')
        if (this.chances > 0) {
          this.chances--
        } else if (this.chances === 0) {
          // end game ?
          this.chances = 3
        }
      }
    },
  },
}
</script>

<style>
.container {
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.container {
  background: #232323;
  background: linear-gradient(to bottom, #ffffff 0%, #e0e0e0 100%);
}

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
  margin: 1rem;
  position: relative;
  overflow: hidden;
  border-radius: 8px;
}

.game-grid {
  position: relative;
  align-items: center;
  z-index: 20;
  height: 100%;
}

.game-bg-gradient,
.game-bg-tile {
  top: 0px;
  right: 0px;
  bottom: 0px;
  left: 0px;
  position: absolute;
  height: 100%;
}

.game-bg-gradient {
  background: linear-gradient(130deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  background-size: 400% 400%;
  animation: gradient 120s ease infinite;
}

.bg-gradient {
  background: linear-gradient(180deg, #0853b4, #1765cc);
}

.game-bg-tile {
  background: url('@/assets/imgs/texture.png') repeat 0 0;
  background-size: 100px;
  animation: bg-scrolling 10s infinite;
  animation-timing-function: linear;
  width: 100%;
  opacity: 15%;
  transform: rotate(20deg);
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

button.btn,
button.btn:active {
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

.chances {
  display: flex;
  justify-content: flex-end;
  margin-right: 5%;
}

.letter {
  display: block;
}

#bgvid {
  position: absolute;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
}

/**/

@keyframes gradient {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

@keyframes bg-scrolling {
  0% {
    background-position: 100px 100px;
  }
}
</style>
