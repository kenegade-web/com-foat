<template>
    <div>
        <audio class="my-4 lg:my-2 bg-black text-center option-li flex-1 cursor-pointer" v-for="audio in audioTracks" :ref="audio.name" :key="audio.id" :src="require('@/static/sfx/'+audio.file)"/>
        <!-- <audio ref="sfxbutton" :src="require('@/static/sfx/Button_05.mp3')"></audio>
        <audio ref="sfxreveal" :src="require('@/static/sfx/Reveal_07.mp3')"></audio>
        <audio ref="sfxbutton" :src="require('@/static/sfx/Underscore_06.mp3')" loop></audio> -->
    </div>
</template>
<script>
export default {
    computed:{
        audioTracks(){
            return this.$store.state.game.audio
        },
        audioPlay(){
            return this.$store.state.game.audioPlay
        },
        audioOn(){
            return this.$store.state.game.audioOn
        },
    },     
    watch:{
        audioPlay:function(val){
            this.playAudio(val)
        }
    },
    methods:{
        playAudio(audioId){
            this.$refs[audioId][0].play();
        }
    }
}
</script>