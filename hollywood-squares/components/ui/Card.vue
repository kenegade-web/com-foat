<template>
  <div
    class="relative bg-red-500 my-auto mx-auto w-36 lg:w-40 border-4 border-black"
  >
    <img class="w-full" :src="`imgs/avatars/${card.id}.jpg`" />
    <div class="absolute bottom-0 flex w-full">
      <div
        class="title flex relative mx-auto bg-white border-2 border-black leading-none py-1 px-3 text-center"
      >
        <div class="my-auto">
          <div>Jane Doe</div>
          <div class="italic text-sm">Title title</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    card: {
      type: Object,
      required: true,
    },
  },
}
</script>
