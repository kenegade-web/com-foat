<template>
  <div>
    <Nuxt />
    <PhoneRotationMessage/>
  </div>
</template>

<script>
import PhoneRotationMessage from '~/components/ui/PhoneRotationMessage.vue'
export default {
  components: {
    PhoneRotationMessage
  },
}
</script>
