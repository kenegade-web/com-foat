<template>
  <div class="leading-10">
    <div class="background-dots absolute inset-0 height-100">
      <svg class="absolute dot-1 max-w-full" fill="yellow" style="height: 659px; width: 659px; top: -290px; left: -268px" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
        <circle cx="5" cy="5" r="5"/>
      </svg>
      <svg class="absolute do-2 max-w-full" fill="yellow" style="height: 756px; width: 756px; top: 203px; right: -200px" viewBox="0 0 7.5 10" xmlns="http://www.w3.org/2000/svg">
        <circle cx="5" cy="5" r="5"/>
      </svg>
      <svg class="absolute dot-3 max-w-full" fill="yellow" style="height: 659px; width: 659px; top: 661px; left: -218px" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
        <circle cx="5" cy="5" r="5"/>
      </svg>
    </div>
    <div class="background-people absolute inset-0 height-100 hidden lg:block">
      <img class="absolute person-1" src="~/assets/imgs/female-1.svg" />
      <img class="absolute person-2" style="width: 463;left: -19px; top:18px" src="~/assets/imgs/man-with-horn.svg" />
      <img class="absolute person-3" style="width: 276px;left:0px; top:800px" src="~/assets/imgs/man-with-camera.svg" />
    </div>
    <div style="font-size: 24px" class="z-10 content absolute inset-0">
      <section class="text-center px-4">
        <img id="header-image" class="ml-8 pb-4 lg:pb-24 pt-8" src="~/assets/imgs/foat-title.svg" />
        <div class="container-lg" style="max-width: 1200px; margin: auto;">
          <h1 class="header font-bold text-6-xl pt-12 lg:pt-18 pb-16 lg:pb-24 leading-none"> My Xfinity Story </h1>
          <p class="text-left" style="font-size: 36px"><strong> Share how Xfinity makes our lives simple, easy and awesome! </strong></p>
          <p class="py-8 text-left"> We want to know Xfinity's positive impact on you or your customer's life. Submit a video story for your chance to be featured in the Future of Awesome Tour as our Golden Award winner! </p>
          <button style="font-size: 36px" class="rounded-full px-12 lg:px-24 font-bold py-2 my-12 text-white bg-black"> SUBMIT YOUR VIDEO </button>
            <!--<Form/>-->
          </div>
      </section>
      <section class="flex flex-col lg:flex-row px-4 lg:px-8 py-16 container-md mx-auto">
        <div class="w-full pb-8 lg:pb-0 lg:w-7/12"> 
          <video style="min-height: 350px;" class="w-full h-full lg:px-8" controls width="250">

            <source src="https://www.youtube.com/watch?v=NpEaa2P7qZI"
                    type="video/webm">

            Sorry, your browser doesn't support embedded videos.
          </video> 
        </div>
        <div class="w-full lg:w-5/12 pl-4"> 
        <h3 style="font-size: 36px" class="font-bold pb-4">Submission tips</h3> 
          <p class="pb-4"> It's your story, tell it how you want. All styles and levels of creativity welcome.</p>
          <ul class="list-disc pl-12">
            <li> Plan your story first </li>
            <li> Shoot in a well-lit area </li>
            <li> Avoid background noise </li>
            <li> Hold phone horizontal when filming </li>
            <li> Under 60 seconds; no more than 90 </li>
            <li> Keep phone steady or use a selfie stick </li>
          </ul>
        </div>
      </section>
      <section class="bg-black p-4 pt-12 pb-32 mt-12 text-white text-center">
        <h3 style="font-size: 36px"> Submit by [Date] </h3>
        <p class="py-4"> We can't wait to see your story. Submit your video today. </p>
        <button style="font-size: 36px" class="rounded-full px-12 lg:px-48 font-bold py-2 text-black bg-white"> SUBMIT </button>
      </section>
    </div>
  </div>
</template>

<script>
export default {}
</script>

<style>
/* Sample `apply` at-rules with Tailwind CSS
.container {
@apply min-h-screen flex justify-center items-center text-center mx-auto;
}
*/

</style>
