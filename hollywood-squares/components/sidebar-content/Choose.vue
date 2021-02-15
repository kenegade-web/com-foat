<template>
        <div class="block text-center text-3xl  font-bold mt-24" v-html="sideBarBodyText"></div>
</template>
<script>

export default {
    props:{
        sideBarBodyText:String
    }
}
</script>
