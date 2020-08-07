<template>
  <div
    :class="{ hidden: !isActive }"
    class="bg-black bg-opacity-75 relative flex-wrap flex h-full mx-auto w-full"
    style=""
  >
    <!-- prettier-ignore -->
    <div class="w-full" style="background: linear-gradient(180deg, #39B54A 0%, rgba(57, 181, 74, 0) 100%);">
      <img
        class="mx-auto w-1/2 lg:w-11/12"
        style="max-width: 900px;"
        src="imgs/jumble/titles/intro-top.png"
      />
    </div>
    <div class="mx-auto relative mt-6 rounded-lg lg:px-5 lg:py-1">
      <img
        class="mx-auto lg:mt-5 w-1/2 lg:w-11/12"
        style="max-width: 900px;"
        src="imgs/jumble/titles/intro.png"
      />
    </div>

    <div
      class="flex lg:text-2xl text-1xl max-w-3xl text-center text-white mt-4 lg:w-10/12 mx-auto"
    >
      Did you know we have our own NASCAR series? It’s true! The NASCAR Xfinity
      Series has been the proving ground for up and coming drivers for the past
      five years!
      <br />
      <br class="hidden lg:block" />
      Race through these NASCAR puzzles to earn up to 300 miles, and come back
      often to challenge the game’s best time.
    </div>

    <div class="w-full mt-auto flex justify-center">
      <button
        class="pill-button minion-bg-blue mb-3 my-auto"
        @click="changeState('instructions')"
      >
        START YOUR ENGINES
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'IntroScreen',
  props: {
    currentUser: Object,
  },
  data() {
    return {
      isActive: true,
    }
  },
  mounted() {
    console.log('Component mounted.')
  },
  methods: {
    changeState(newState) {
      this.$parent.changeState(newState)
    },
  },
}
</script>
