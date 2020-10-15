<template>
  <div class="container">
    <div>
      <form class="w-full max-w-sm" enctype="multipart/form-data">
        <div class="md:flex md:items-center mb-6">
          <div class="md:w-1/3">
            <label
              class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
              for="inline-first-name">
              First Name
              </label>
          </div>
          <div class="md:w-2/3">
            <input
              id="inline-first-name"  
              class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" 
              type="text" 
              value="Jane Doe">
          </div>
        </div>
        <div class="md:flex md:items-center mb-6">
          <div class="md:w-1/3">
            <label
              class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
              for="inline-last-name">
              Last Name
              </label>
          </div>
          <div class="md:w-2/3">
            <input
              id="inline-last-name"  
              class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" 
              type="text" 
              value="Jane Doe">
          </div>
        </div>
        <div class="md:flex md:items-center mb-6">
            <div class="md:w-1/3">
            <label
              class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
              for="inline-email">
              Work Email
            </label>
            </div>
            <div class="md:w-2/3">
            <input
                id="inline-email"  
                class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" 
                type="email" 
                value="Jane Doe">
            </div>
        </div>
        <div class="md:flex md:items-center mb-6">
            <div class="md:w-1/3">
            <label
              class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
              for="inline-email">
              Position
            </label>
            </div>
            <div class="md:w-2/3">
            <input
                id="inline-position"  
                class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" 
                type="position" 
                value="Jane Doe">
            </div>
        </div>
        <div class="md:flex md:items-center mb-6">
          <div class="md:w-1/3">
              <label
              class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
              for="inline-division">
              Division
              </label>
          </div>
          <div class="md:w-2/3">
              <select class="block appearance-none w-full bg-white border border-gray-400 hover:border-gray-500 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline">
                  <option>Central</option>
                  <option>Northeast</option>
                  <option>West</option>
                  <option>HQ</option>
                  <option>National COE</option>
              </select>
          </div>
        </div>
        <div class="md:flex md:items-center mb-6">
            <div class="md:w-1/3">
                <label
                class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                for="inline-location">
                Location
                </label>
            </div>
            <div class="md:w-2/3">
            <input
                id="inline-location"  
                class="bg-gray-200 appearance-none border-2 border-gray-200 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500" 
                type="position" 
                value="Location">
            </div>
        </div>
        <div class="md:flex md:items-center mb-6">
            <div class="md:w-1/3">
                <label
                class="block text-gray-500 font-bold md:text-right mb-1 md:mb-0 pr-4"
                for="inline-video">
                Video
                </label>
            </div>
            <div class="md:w-2/3">
              <input type="file" multiple name="inline-video" :disabled="isSaving" @change="filesChange($event.target.name, $event.target.files);"
            accept="image/*" class="input-file">
            </div>
        </div>

        <div class="md:flex md:items-center">
            <div class="md:w-1/3"></div>
            <div class="md:w-2/3">
                <button class="shadow bg-purple-500 hover:bg-purple-400 focus:shadow-outline focus:outline-none text-white font-bold py-2 px-4 rounded" type="button">
                Sign Up
                </button>
            </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  
}
</script>

<style>
/* Sample `apply` at-rules with Tailwind CSS
.container {
@apply min-h-screen flex justify-center items-center text-center mx-auto;
}
*/

</style>
