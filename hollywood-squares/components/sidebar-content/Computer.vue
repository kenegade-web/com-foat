<template>
  <div class="text-center">
    <!-- eslint-disable-next-line prettier/prettier -->
    <span class="block text-center text-3xl font-bold mt-24" v-html="sideBarBodyText"></span>
          <div class="mx-auto flex">
            <svg
              class="mx-auto animate-spin h-12 w-12 text-blue-700"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          </div>
  </div>
</template>
<script>

export default {
    props:{
        sideBarBodyText:String
    }
}
</script>
