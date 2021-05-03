<template>
  <div
    class="modal absolute fixed w-full h-full top-0 left-0 flex items-center z-50 justify-center animated fadeIn"
  >
    <div
      class="modal-overlay absolute w-full h-full bg-gray-900 opacity-50"
     
    ></div>

    <div
      class="modal-container mx-auto z-50 relative " style="box-shadow:none !important;"
    >
      <div class="bg-gray-900 max-w-4xl modal-content mx-auto text-left p-8 ">
          <!-- <div class="-m-4 absolute bg-black border border-gray-600 border-radius button cursor-pointer font-bold hover:bg-gray-800 pt-1 pt-2 px-3 right-0 rounded-full text-1xl text-gray-300 top-0 z-50" @click="closeModal">X</div> -->
        <div class="flex justify-between items-center flex-col flex-wrap relative">
        <img data-v-fe2ecd58="" src="assets/img/showtime-w.svg" alt="logo" class="logo-top">
        <h1 class="text-1xl text-white text-center py-2 px-8">{{this.modalCopy}} </h1>
        <client-only>
            <vimeo-player
              ref="player"
              player-height="400" 
              
              autoplay
              :video-id="vimeoId"
              v-if="isVideo"
            />
            <!-- <vimeo-player
              ref="player"
              :player-width="500"
              controls="false"
              :video-id="vimeoId"
               @ended="closeModal"
            /> -->
        </client-only>
        <button class="relative bg-gray-800 hover:bg-gray-700 hover:text-white mx-auto mt-6 pt-2 pb-1 lg:pb-2 lg:pt-3 text-1xl lg:text-2xl text-center text-white uppercase w-60 z-20 cursor-pointer" @click="closeModal">NEXT</button>
      </div>
    </div>
  </div>
  </div>
</template>

<script>
export default {
  data(){
    return{
      playPromise: null,
      isVideo:false,
      round: 1
    }
  },
  computed:{
    vimeoId(){
      return this.$parent.vimeoId;
    },
    modalCopy(){
      switch(this.round){
        case 1:
          return 'SHOWTIME Originals like BILLIONS, THE CHI and CITY ON A HILL bring unique characters to life and keep fans of gritty dramas coming back for more.'
          break;
        case 2: 
          return 'Fans of boundary-pushing comedy will love SHOWTIME Originals like SHAMELESS, BLACK MONDAY, DESUS AND MERO and more.'
          break;
        case 3:
          return 'With SHOWTIME On Demand, catch up on past and current series, limited series events, SHOWTIME Original movies and documentaries, and even more.'
          break;
     }
    }
  },
  methods: {
    closeModal() {
      this.isVideo = false;
      this.$emit('hideModal')
    },
  },
}
</script>

<style style="scss" scoped>
.modal-content p {
  display: flex;
  /* width: 300px;
  height: 80px; */
  justify-content: center;
  align-items: center;
  border: 1px solid #cacaca;
}

.modal-content p:hover {
  border-color: #ffffff;
}

.modal-content p img {
  width: 8rem;
}

.modal-container {
  box-shadow: 0 0px 15px 15px rgb(0 0 0 / 15%);
}

.fadeIn {
  animation-duration: 350ms;
}
</style>
