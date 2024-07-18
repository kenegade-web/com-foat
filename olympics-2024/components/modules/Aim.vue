<template lang='pug'>
.aim-module
    include ../../assets/pug/index
    +aim
    //- +soccerball

</template>

<style lang='sass' scoped>
.aim-module
    margin-top: 1rem
    position: absolute
    display: flex
    justify-content: center
    align-items: flex-start
    width: 100%
    height: 100%
    top: -30%
    z-index: 999
    .aim, .meters
        scale: 1 !important
      
    // .meters
    //     display: none

</style>