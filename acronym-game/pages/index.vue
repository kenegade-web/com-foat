<template>
  <div class="container">
    <div class="game">
      <div class="game-grid grid grid-cols-4 gap-4 text-white">
        <span class="col-span-2">
          <Meter />
        </span>
        <span class="col-span-2">
          <Chances />
        </span>
        <span class="current-word col-span-4">SOS</span>
        <span class="option-1 col-span-4 lg:col-span-2"
          ><button class="btn bg-gradient">save our ship</button></span
        >
        <span class="option-2 col-span-4 lg:col-span-2"
          ><button class="btn bg-gradient">show over soon</button></span
        >
      </div>
      <div class="game-bg-gradient"></div>
      <div class="game-bg-tile"></div>
      <div class="game-bg-plane"></div>
    </div>
  </div>
</template>

<script>
export default {}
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
  background: url('https://assets.codepen.io/272923/bg0.png') repeat 0 0;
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
