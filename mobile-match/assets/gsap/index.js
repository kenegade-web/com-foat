import gsap from 'gsap'

export const animations = {
mounted() {},

methods: {
    
setPhones() {
    gsap.set('.game-module', {y: '-100vh'})
},

playPhones() {
    const tl = gsap.timeline()
    tl.to('.game-module', {y: 0, duration: 1})
}

}
}