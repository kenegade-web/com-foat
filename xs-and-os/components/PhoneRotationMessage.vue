<template>
    <div class="overlay">
      <img src="imgs/XandOs-wht.svg" alt="" class="flex mt-16 mx-auto w-56">
      <div class="iconContainer">
        <div class="phone"><i class="fa fa-repeat"></i></div>
          <p class="text-white uppercase font-black text-2xl">This activity is best experienced on a larger device.</p>
        </div>
    </div>
</template>
<style lang="scss" scoped>


//Rotation Overlay
.overlay {
    display: none;
    position: absolute;
    top: 0;
    background: rgb(59, 56, 56);
    background: radial-gradient(circle, rgb(92, 88, 88) 0%, rgba(0, 0, 0, 1) 100%);
    width: 100%;
    height: 100%;
    z-index: 100;
}

.iconContainer {
    width: 230px;
    height: 200px;
    position: absolute;
    left: 50%;
    top: 40%;
    margin-left: -115px;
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
    border: 0 solid #eeeeee;
    background-image: linear-gradient(to top right, #f3d896, #f19d6d, #d691a1, #b1afcc, #a1cce2, #88b99b, #e8d4a1);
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

@media only screen and (max-width: 1000px) {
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
        border-width: 9px 9px;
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