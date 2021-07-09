<template>
  <div class="flex justify-around relative w-full">
      <div v-if="formSubmit" class="absolute animated zoomInUp shadow bg-white flex justify-around mt-32 progress z-50" style="border-radius:400px; ">
        <div class="absolute flex flex-col h-full justify-around w-full">
          <div v-if="this.stage=='loading'">
            <div class="w-full -mt-6 percent text-2xl text-center text-white leading-none font-black uppercase"><span class="text-4xl">{{this.percentComplete}}</span> <br> Loaded</div>
          </div>
          <div v-else>
            <div class="w-full -mt-6 percent text-2xl text-center text-white leading-none font-black uppercase animated animate">
              <i class="-ml-8 -mt-20 absolute fa-pulse fa-spinner fas opacity-25 text-white w-full" style="font-size:210px;"></i>
              <span class="text-4xl">Processing Video</span> <br> {{this.updateMessage}}</div>
          </div>
        </div>
          <div class="bar my-auto bg-yellow-400" style="border-radius:300px;" :style="{'width':this.percentComplete, 'height': this.percentComplete}"></div >
      </div>
    <div :class="{'opacity-50': this.formSubmit }">
      <h2 class="text-left text-center text-3xl" ><strong>Submit by November 30</strong></h2>
      <p class="text-left text-1xl text-center" ><strong> We can't wait to see your story. Submit your video today.</strong></p>
      <p class="text-1xl text-center text-red-700" v-if="errors.length">
        <b>Please correct the following error(s):</b>
        <ul>
          <li v-for="error in errors" :key="error">{{ error }}</li>
        </ul>
      </p>
      <form class="w-full max-w-xl mx-auto" enctype="multipart/form-data" id="form">
        <div class="md:flex md:items-center mb-6">
          <!-- <slot></slot> -->
          <!-- <input type="hidden" name="csrf" :value="csrf"> -->
          <div class="md:w-1/4">
            <label
              class="block text-gray-800 text-1xl pt-2 font-bold md:text-right mb-1 md:mb-0 pr-4"
              for="first-name">
              First Name
              </label>
          </div>
          <div class="md:w-3/4">
            <input
              id="first-name" 
              name="first-name"  
              class="bg-gray-100 appearance-none border border-gray-600 w-full pt-3 pb-2 px-4 text-gray-700 text-1xl leading-tight focus:outline-none focus:bg-white focus:border-gray-500" 
              type="text" 
              value="" 
              v-model="form.firstName">
          </div>
        </div>
        <div class="md:flex md:items-center mb-6">
          <div class="md:w-1/4">
            <label
              class="block text-gray-800 text-1xl pt-2 font-bold md:text-right mb-1 md:mb-0 pr-4"
              for="last-name">
                Last Name
              </label>
          </div>
          <div class="md:w-3/4">
            <input
              id="last-name"  
              name="last-name"  
              class="bg-gray-100 appearance-none border border-gray-600 w-full pt-3 pb-2 px-4 text-gray-700 text-1xl leading-tight focus:outline-none focus:bg-white focus:border-gray-500" 
              type="text" 
              value=""
              v-model="form.lastName">
          </div>
        </div>
        <div class="md:flex md:items-center mb-6">
            <div class="md:w-1/4">
            <label
              class="block text-gray-800 text-1xl pt-2 font-bold md:text-right mb-1 md:mb-0 pr-4"
              for="email">
              Work Email
            </label>
            </div>
            <div class="md:w-3/4">
            <input
                name="email"  
                id="email"  
                class="bg-gray-100 appearance-none border border-gray-600 w-full pt-3 pb-2 px-4 text-gray-700 text-1xl leading-tight focus:outline-none focus:bg-white focus:border-gray-500" 
                type="email" 
                value=""
                v-model="form.email">
            </div>
        </div>
        <div class="md:flex md:items-center mb-6">
            <div class="md:w-1/4">
            <label
              class="block text-gray-800 text-1xl pt-2 font-bold md:text-right mb-1 md:mb-0 pr-4"
              for="position">
              Position
            </label>
            </div>
            <div class="md:w-3/4">
            <input
                name="position"  
                id="position"  
                class="bg-gray-100 appearance-none border border-gray-600 w-full pt-3 pb-2 px-4 text-gray-700 text-1xl leading-tight focus:outline-none focus:bg-white focus:border-gray-500" 
                type="text" 
                value=""
                v-model="form.position">
            </div>
        </div>
        <div class="md:flex md:items-center mb-6">
          <div class="md:w-1/4">
              <label
              class="block text-gray-800 text-1xl pt-2 font-bold md:text-right mb-1 md:mb-0 pr-4"
              for="division">
              Division
              </label>
          </div>
          <div class="md:w-3/4">
              <select name="division"   class="block appearance-none w-full bg-white border text-1xl border-gray-600 hover:border-gray-500 px-4 pt-3 pb-2 pr-8 leading-tight focus:outline-none focus:shadow-outline" v-model="form.division">
                  <option value="null">Choose Your Division</option>
                  <option>Central</option>
                  <option>Northeast</option>
                  <option>West</option>
                  <option>HQ</option>
                  <option>National COE</option>
              </select>
          </div>
        </div>
        <div class="md:flex md:items-center mb-6">
            <div class="md:w-1/4">
                <label
                class="block text-gray-800 text-1xl pt-2 font-bold md:text-right mb-1 md:mb-0 pr-4"
                for="location">
                Location
                </label>
            </div>
            <div class="md:w-3/4">
            <input
                id="location"
                name="location"  
                class="bg-gray-100 appearance-none border border-gray-600 w-full pt-3 pb-2 px-4 text-gray-700 text-1xl leading-tight focus:outline-none focus:bg-white focus:border-gray-500" 
                type="text" 
                value=""
                v-model="form.location">
            </div>
        </div>
        <div class="md:flex md:items-center mb-6">
            <div class="md:w-1/4">
                <label
                class="block text-gray-800 text-1xl pt-2 font-bold md:text-right mb-1 md:mb-0 pr-4"
                for="video">
                Upload File
                </label>
            </div>
            <div class="md:w-3/4">
              <!-- <input type="file" multiple name="video" :disabled="isSaving" @change="filesChange($event.target.name, $event.target.files);" -->
              <input type="file" multiple  ref="video" accept="Video/*" class="input-file">
            </div>
        </div>
        <div class="md:flex md:items-center pl-10 mb-4">
          <label class="inline-flex items-center">
            <input type="checkbox" class="form-checkbox h-10 w-10 text-indigo-600" in="permission" v-model="form.permission">
            <span class="ml-3 text-lg">Comcast has my permission to use this video for internal communication purposes.</span>
          </label>
         </div>

        <div class="md:flex md:items-center">
            <div class="flex w-100 mx-auto">
                <button @click="formValidate" class="bg-black focus:outline-none focus:shadow-outline font-bold hover:bg-gray-800 px-24 pt-2 pb-1 mx-auto rounded-full text-1xl text-white uppercase" type="button">
                SUBMIT
                </button>
            </div>
        </div>
      </form>
    </div>
  </div>
</template>
<script>
   var token = document.head.querySelector('meta[name="csrf-token"]');
    window.axios.defaults.headers.common['X-CSRF-TOKEN'] = token.content;
  export default {
        props:{
            version: String
        },
        mounted(){
          },
        nextTick(){
          // this.bar = this.$refs.bar
          // this.percent = this.$refs.percent
        },
        data () {
           return {
             barWidth:'0%',
             barHeight:'0%',
             percentComplete:'0%',
             errors: [],
             formSubmit:false,
             form:{
               firstName:null,
               lastName:null,
               email:null,
               position:null,
               division:null,
               location:null,
               permission:null,
             },
             theError:{},
             stage:'loading',
             updateMessage:'This will only take a minute.'
          }
        },
        computed:{

        },
        methods: {

          formValidate(){
              this.errors = [];
                if (this.form.firstName
                && this.form.lastName
                && this.form.email
                && this.form.position
                && this.form.division
                && this.form.location
                && this.form.permission
                && this.$refs.video.value !== ''){
                    this.uploadVideo();
                  } else if (this.$refs.video.value == '') {
                    this.errors.push('Did you forget the video?');
                  } else{
                    this.errors.push('All fields are required.');
                  }
                }
          ,
          uploadVideo() {
   
              this.formSubmit = true;
              var form = document.getElementById('form');
              let formData = new FormData(form)
              formData.append("video",  this.$refs.video.files[0])
              let url = '/videos'
              this.$axios({
                method: 'post',
                headers: {
                  'Content-Type': 'multipart/form-data'
                },
                url: url,
                data:  formData,
                beforeSend: () => {
                    var percentVal = '0%';
                    this.barWidth = percentVal
                    //this.$refs.percent.html(percentVal);
                },
                onUploadProgress: (progressEvent) => {
                  this.percentComplete = parseInt( Math.round( ( progressEvent.loaded / progressEvent.total ) * 100 )) + '%'
                  console.log('percent: '+ this.percentComplete)
                    //var percentVal = percentComplete + '%';
                    this.barWidth = this.barHeight =  this.percentComplete
                    //this.$refs.percent.html(percentVal);
                    if (progressEvent.lengthComputable) {
                      console.log(progressEvent.loaded + ' ' + progressEvent.total);
                      //this.updateProgressBarValue(progressEvent);
                    }
                    this.percentComplete == '100%' ?  (
                      this.stage = 'working',
                      setTimeout(() => {
                        this.updateMessage = 'Just a little longer'
                      }, 15000),
                      setTimeout(() => {
                        this.updateMessage = 'We\'re almost there'
                        }, 30000),
                      setTimeout(() => {
                        this.updateMessage = 'Just a few moments more'
                      }, 45000),
                      setTimeout(() => {
                        this.updateMessage = '...And we\'re done!'
                      }, 60000)
                ) : null
              }}).then((response)=>{
                this.updateMessage = '...And we\'re done!'
                setTimeout(() => {
                  this.$emit('fileUploaded', response.data.first_name)
                }, 1500);
                //response.data.status == 'success' ? this.$emit('fileUploaded', response.data.first_name) : null
             
               // (this.theError = response, this.errors.push(response.errors[0]), this.formSubmit = false)

              }).catch(error=>{
                this.formSubmit = false;
                
                   this.theError = error.response.data.errors
                 if(error.response.data.errors.email){
                   this.errors.push(error.response.data.errors.email[0])
                 } else if (error.response.data.errors.video[0]){
                   this.errors.push(error.response.data.errors.video[0])
                 }
              });
          
        }
      }
  }
</script>
    <style>
        .progress {width:100%; height:400px; width:400px; }
        .bar { background-color: #FFE100; border-radius:300px; }
        .percent { position:absolute; display:inline-block; color: #ffffff;}
   </style>
