<template>
        <div class="bg-cover px-20 w-full h-full mx-auto flex flex-col absolute top-0 left-0 z-10" >
            <div class="w-5/6 px-10 mx-auto w-full h-full flex my-auto rounded-lg " style="max-height: 450px; max-width: 900px; background: linear-gradient(45.14deg, #AAA4D5 40.91%, #746EA4 78.24%);">
                <div class="flex flex-wrap mx-auto w-full py-auto">
                    <div class="w-full my-auto w-full">
                        <iframe v-bind:class="{'hidden':hideVideo}" class="w-10/12 lg:w-full lg:h-full mx-auto animated fadeIn" style="min-height:320px;" :src="videoId" id='trailer'  frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>
<!--                         <iframe v-bind:class="{'hidden':hideVideo}" class="lg:hidden mx-auto animated fadeIn" :src="videoId" id='trailer' width="500" height="300" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>
                        <iframe v-bind:class="{'hidden':hideVideo}" class="hidden lg:flex mx-auto animated fadeIn" :src="videoId" id='trailer' width="720" height="300" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe> -->
                    </div>
                    <div class="w-full mt-auto flex justify-center">
                        <button  @click="nextClicked" v-bind:class="{ hidden: isHidden }"  style="background-color: #746EA4;" class='animated fadeInUp h-10 mb-10 my-auto rounded text-1xl text-white w-2/5 pt-2 pb-1 rounded-lg'>
                            NEXT    
                        </button>
                    </div>
                </div>
            </div>
        </div>
</template>

<script>
    import Player from '@vimeo/player';

    export default {
        props:{
            renderedVideo:String,
        },
        Player,
        mounted() {
            
        },
        data(){
            return {
                isHidden: true,
                hideVideo: true,
                player: Player,
                videoId:'https://player.vimeo.com/video/415265610'
            }
        },
        methods:{
            setVideo(){
                let obj = this;
                setTimeout(() => this.hideVideo = false, 100);
                setTimeout(() => this.isHidden = false, 2500);
                var iframe = document.querySelector('iframe');
                obj.player = new Player(iframe);
                obj.player.on('play',function(){
                    console.log('Im playing!!');
                })
            },
            nextClicked(event){
                this.$emit('clicked');
                this.player.pause();
            },
        }
    }
</script>
