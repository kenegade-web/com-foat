<template>
  <div>
    <Nuxt />
  </div>
</template>

<style>
@font-face {
    font-family: 'XFinityBrown-Regular';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url('~assets/font/XfinityBrown-Regular.otf') format('truetype');
  }
html {
  font-family: 'XfinityBrown-Regular';
  font-size: 16px;
  word-spacing: 1px;
  -ms-text-size-adjust: 100%;
  -webkit-text-size-adjust: 100%;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  box-sizing: border-box;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
}

.button--green {
  display: inline-block;
  border-radius: 4px;
  border: 1px solid #3b8070;
  color: #3b8070;
  text-decoration: none;
  padding: 10px 30px;
}

.button--green:hover {
  color: #fff;
  background-color: #3b8070;
}

.button--grey {
  display: inline-block;
  border-radius: 4px;
  border: 1px solid #35495e;
  color: #35495e;
  text-decoration: none;
  padding: 10px 30px;
  margin-left: 15px;
}

.button--grey:hover {
  color: #fff;
  background-color: #35495e;
}

#header-image {
  width: 471px;
  max-width: 80vw; 
  margin: auto; 
  margin-left: 5%
}

.header {
  font-size: 80px;
}



@media (min-width: 768px) {
  #header-image {
    margin-left: 45%
  }
  .header {
    font-size: 124px;
  }
  

  .person-1 {
  top: 130px;
  width: 240px;
  right: -25px;
}

}

@media (min-width: 1200px) {
   .person-1 {
    top: 18px;
    right: 51px;
    width: 264px;
  }
}
</style>
