<template>
  <div class="lg:py-56 relative h-screen flex flex-wrap my-auto mx-auto  bg-cover bg-bottom" style="background-image: url('imgs/bg.jpg'); ">
    
    <div class="absolute h-screen w-screen top-0" style="background: radial-gradient(circle, rgb(43, 43, 43) 0%, rgba(0,0,0,0.6573004201680672) 100%);"></div>
    
    <div class="minion-text-blue z-10 text-4xl lg:text-6xl w-full text-center font-medium pt-10">
      <h1>{{error}}</h1>
    </div>

    <div class="text-white z-10 text-center w-full lg:text-3xl">
      You do not have the correct permissions to access this page.
    </div>
    <div class="z-10 text-white text-center w-full">
      <img class="w-2/6  mx-auto" src="imgs/locked/icon.png" />
    </div>
  </div>
</template>

<script>
export default {
  props: ['error'],
}
</script>