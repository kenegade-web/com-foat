<template>
    <div class="overlay">
      <div class="iconContainer">
        <div class="phone"><i class="fa fa-repeat"></i></div>
          <p class="text-white uppercase font-black text-2xl">Please Rotate your device</p>
        </div>
    </div>
</template>
<script>
export default {
    name:"PhoneRotationMessage",
}
</script>
<style lang="scss" scoped>


//Rotation Overlay
.overlay {
    display: none;
    position: absolute;
    top: 0;
    background: rgb(59, 56, 56);
    background: radial-gradient(circle, rgba(59, 56, 56, 1) 0%, rgba(0, 0, 0, 1) 100%);
    width: 100%;
    height: 100%;
    z-index: 100;
}

.iconContainer {
    width: 200px;
    height: 200px;
    position: absolute;
    left: 50%;
    top: 50%;
    margin-left: -100px;
    margin-top: -100px;
    & p {
        display: inline-block;
        width: 100%;
        text-align: center;
        margin: 0;
        opacity: 0;
    }
}

.phone {
    position: relative;
    left: 50%;
    margin-left: -50px;
    width: 0;
    height: 0;
    border: 0 solid #2D9CDB;
    background: white;
    border-radius: 10px;
    box-sizing: border-box;
    & i {
        text-align: center;
        width: 100%;
        line-height: 120px;
        font-size: 50px;
        color: #454545;
        opacity: 0;
    }
}

@media only screen and (max-width: 567px) {
    .overlay {
        display: block;
    }
    .overlay .phone {
        animation: sizeIncrease .5s forwards ease, borderIncrease .5s .5s forwards ease, rotateRight .7s 1s forwards ease;
    }
    .overlay .phone i {
        animation: fadePhoneIn .5s .8s forwards ease;
    }
    .overlay .iconContainer p {
        animation: fadePhoneIn .5s 1.3s forwards ease;
    }
}


/* KEYFRAMES
  ------------------------------------------- */


/* Animate width + height */

@keyframes sizeIncrease {
    0% {
        width: 0;
        height: 10px;
    }
    50% {
        width: 100px;
        height: 10px;
    }
    100% {
        width: 100px;
        height: 160px;
    }
}


/* Add borders */

@keyframes borderIncrease {
    100% {
        border-width: 12px 12px;
    }
}


/* fade-in  */

@keyframes fadePhoneIn {
    100% {
        opacity: 1;
    }
}


/* Rotate device */

@keyframes rotateRight {
    100% {
        transform: rotate(90deg);
    }
}

   
</style>