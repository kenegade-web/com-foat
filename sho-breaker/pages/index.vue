<template>
<div class="home">
    <div id="intro-screen" class="flex flex-col" v-if="introScreen" >
      <IntroOutro @goBreakout="startGame"/>
    </div>
    <div id="main-container" v-if="isContainer" style="background: black url('assets/img/bricks-bg.png') no-repeat center center fixed; ">
      <Game />
      <div class="scoreboard">
        <img
          src="assets/img/score-board.png"
          alt="Score Board"
          class="score_board"
        />
        <div class="lives">
          <h1 class="text-2xl sm:text-3xl md:text-4xl text-white lives-text">LIVES</h1>
          <img src="assets/img/ball.png" alt="ball1" id="ball1" />
          <img src="assets/img/ball_1.png" alt="ball2" id="ball2" />
          <img src="assets/img/ball_2.png" alt="ball3" id="ball3" />
        </div>
        <div class="display-score">
          <img
            src="assets/img/score-box.png"
            alt="Score Box"
            class="score_box"
          />
          <p class="text-1xl sm:text-3xl md:text-4xl " id="score_digit"></p>
        </div>
        <img src="assets/img/showtime-w.svg" alt="logo" class="show" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Home",
  data() {
    return {
      slideIndex: 1,
      introScreen: true,
      breakButton: false,
      isDots: false,
      isPlay: false,
      isContainer: false,
      isMiddle: true,
      isText: true,
      buttonImg: true,
    };
  },
  mounted() {
    this.introScreen = true;
    this.isPlay = false;
    this.isContainer = false;

    if (screen.width > 414) {
      this.breakButton = true;
      this.isDots = false;
    }
  },
  methods: {
    startGame(){
      this.introScreen = false;
      this.isPlay = false;
      this.isContainer = true;
    },
    showSlides(n) {
          console.log('log:' + n)
      if (n === 4) {
        this.breakButton = true;
        this.isDots = false;
      } else {
        this.breakButton = false;
      }
      var i;
      var slides = document.getElementsByClassName("block-img");
      var dots = document.getElementsByClassName("dot");
      if (n > slides.length) {
        this.slideIndex = 1;
      }
      if (n < 1) {
        this.slideIndex = slides.length;
      }
      for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
      }
      for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
      }
      slides[this.slideIndex - 1].style.display = "block";
      dots[this.slideIndex - 1].className += " active";
    },
    currentSlide(n) {
      this.showSlides((this.slideIndex = n));
    },
    nextPage() {
      this.isPlay = true;
      this.isMiddle = false;
      this.isText = false;
      this.buttonImg = false;
      if (screen.width <= 414) {
        this.isDots = true;
        if (this.isDots) {
          setTimeout(() => {
            this.showSlides(this.slideIndex);
          }, 100);
        }
      }
    },
    breakOutBtn() {
      this.introScreen = false;
      this.isPlay = false;
      this.isContainer = true;
    },
  },
};
</script>
<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
</style>