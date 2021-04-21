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
      <div class="modal-content text-left ">
          <!-- <div class="-m-4 absolute bg-black border border-gray-600 border-radius button cursor-pointer font-bold hover:bg-gray-800 pt-1 pt-2 px-3 right-0 rounded-full text-1xl text-gray-300 top-0 z-50" @click="closeModal">X</div> -->
        <div class="flex justify-between items-center flex-col flex-wrap relative">
        <client-only>
            <vimeo-player
              ref="player"
              player-height="500" 
              :player-width="vimeoWidth"
              autoplay
              :video-id="vimeoId"
              v-if="isVideo"
               @ended="closeModal"
            />
            <!-- <vimeo-player
              ref="player"
              :player-width="500"
              controls="false"
              :video-id="vimeoId"
              @ended="mode = 'answer'"
            /> -->
        </client-only>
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
    }
  },
  computed:{
    vimeoId(){
      return this.$parent.vimeoId;
    },
    vimeoWidth(){
      return window.innerWidth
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
