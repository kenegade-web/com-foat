<template>
    <div class="container">
        <a href="#" @click.prevent="login">Login!</a>
    </div>
</template>

<script>
export default {
      methods: {
        login() {
          // this.$axios.get('sanctum/csrf-cookie').then(res =>{
            // this.$axios.setHeader()
              // console.log(res)
              this.$auth.loginWith('laravelSanctum', {
                  data: {
                      email: 'ken@getrenegade.com',
                      password: '9EEr<z]rM7cut2,5',
                  }
              })
            // })
        },
    },
}
</script>
