import gsap from 'gsap'

export const animations = {
mounted() {},

methods: {
    
setGame() {
    gsap.set('.game-module', {y: '-100vh'})
},

playGame() {
    const tl = gsap.timeline()
    tl.to('.game-module', {y: 0, duration: 1})
}

}
}