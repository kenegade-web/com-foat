<template>
    <div class="container">
        <a href="#" @click.prevent="login">Login!</a>
    </div>
</template>

<script>
export default {
      methods: {
        login() {
          this.$axios.get('https://foatapi.xcentercentral.com/sanctum/csrf-cookie').then(res =>{
              console.log(res)
              // this.$auth.loginWith('laravelSanctum', {
              //     data: {
              //         email: 'ken@getrenegade.com',
              //         password: '9EEr<z]rM7cut2,5',
              //     },
              //     headers: {
              //         'X-XSRF-TOKEN': (() => {
              //             const name = 'XSRF-TOKEN'
              //             const cookies = '; ' + document.cookie
              //             const parts = cookies.split('; ' + name + '=')
              //             const value = parts.length == 2 ? parts.pop().split(';').shift() : null

              //             console.log('>>> XSRF-TOKEN', value)

              //             return value
              //         })(),
              //     },
              // })
            })
        },
    },
}
</script>
