<template>
        <div class="text-2xl  mt-12" v-html="statement"></div> <!--- Question Span -->
</template>
<script>

export default {
    props:{
        statement:String
    }
}
</script>
