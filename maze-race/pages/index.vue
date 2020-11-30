<template>
  <div class="wrap">
    <style id="rules"></style>
    <div class="space" id="app">
      <div class="info">
        <nav id="stages-nav">
          <a href="?0">prologue</a>
          <a href="?1">maze 1</a>
          <a href="?2">message 1</a>
          <a href="?3">maze 2</a>
          <a href="?4">message 2</a>
          <a href="?5">maze 3</a>
          <a href="?6">epilogue</a>
          <a href="?7">maze 4 (original) </a>
        </nav>
      </div>
      <div class="arena">
        <div class="stages" id="stages"></div>
      </div>
    </div>
    <GameBoard/>
  </div>
</template>

<script>
// import GameBoard from '~/components/GameBoard.vue'
export default {
 head() {
    // return {
    //   script: [
    //     { hid: 'pacman', src: 'gameboard.js', defer: true }
    //   ]
    // }
  }
}
</script>
