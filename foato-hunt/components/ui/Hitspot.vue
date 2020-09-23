<template>
    <div class="hitspot bg-black absolute z-20" :class="{highlight:clicked}" :style="'width:'+options.w+'; height:'+ options.h+'; top:'+options.t+ '; left:'+options.l +';'" @click="goodClick(this, options.id, options.label)"></div>
</template>

<script>
    export default {
        props:{
            options:Object
        },
        data () {
           return {
               clicked:false
           }
        },
        methods:{
            goodClick(e,id, label){
                this.clicked = true;
                this.clicked ? null : this.$emit('goodClick', id, label);
            },
        }
    }
</script>
