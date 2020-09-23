<template>

    <div class="relative">
        <div class="max-w-6xl z-10 mx-auto text-base text-white my-auto lg:text-2xl lg:pt-1 cursor-pointer">
          <div  >
              <UiHitspot v-for="hitspot in hitspots" :key="hitspot.id" :options="hitspot"/>
            <!-- <div class="hitspot bg-black absolute z-20" :class="{highlight:hitspot.clicked}" :style="'width:'+hitspot.w+'; height:'+ hitspot.h+'; top:'+hitspot.t+ '; left:'+hitspot.l +';'" @click="$set(hitspot, 'clicked', !hitspot.null); goodClick(this, hitspot.id, hitspot.label)"></div> -->
          </div>
            <img class="w-100" :src="'/imgs/photos/' + photoId + '/'+version+'.jpg'" alt="" @click="badClick">
        </div>
    </div>
    
</template>

<script>
    export default {
        props:{
            photoId:String,
            version: String
        },
        data () {
           return {
                hitspots:[
                    {
                        id:1,
                        label:'cat',
                        w: '20%',
                        h:'13%',
                        t: '14%',
                        l: '49.4%'
                    },
                    {
                        id:2,
                        label:'shirt',
                        w: '31%',
                        h:'40%',
                        t: '60%',
                        l: '.4%'
                    },
                ]
           }
        },
        methods:{
            goodClick(e,id, label){
                this.$emit('goodClick', id, label);
            },
            badClick(){
                this.$emit('badClick');
            },
        }
    }
</script>
