<template>
    <Nuxt />
</template>

<style>
html {
    font-family: 'Source Sans Pro', -apple-system, BlinkMacSystemFont,
        'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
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

body {
    background-image: url('~/assets/imgs/bg-page-2.png');
    background-size: cover;
    /* background-color: #154acc;

    background-position: 50% 100%; */
    user-select: none;
}

.container {
    margin: 0 auto;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    background: linear-gradient(
        to bottom,
        rgb(255 255 255/ 8%) 0%,
        rgb(255 255 255 / 0%) 70%
    );
    /* background: #6138f5;
    background: #8b6bff; */
}
</style>
