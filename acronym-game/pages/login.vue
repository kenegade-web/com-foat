<template>
    <div class="container">
        <a href="#" @click.prevent="login">Login!</a>
    </div>
</template>

<script>
export default {
  mounted(){
    this.$axios.get('https://foatapi.xcentercentral.com/sanctum/csrf-cookie').then(res =>{
      console.log(res)
    })
  },
    methods: {
        login() {
            this.$auth.loginWith('laravelSanctum', {
                data: {
                    email: 'ken@getrenegade.com',
                    password: '9EEr<z]rM7cut2,5',
                },
            })
        },
    },
}
</script>
