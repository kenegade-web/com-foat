<template>
    <transition name="fade">
        <span v-show="streak" class="message">
            <span class="message-scroll">{{ streakText.repeat(1000) }}</span>
        </span>
    </transition>
</template>

<script>
export default {
    props: {
        streak: {
            type: Boolean,
            default: false,
        },
        streakText: {
            type: String,
            default: '',
        },
    },
}
</script>
