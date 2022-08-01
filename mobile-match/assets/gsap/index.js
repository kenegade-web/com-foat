import gsap from 'gsap'

export const animations = {
mounted() {},

methods: {
    
showGsap() {
    const tl = gsap.timeline()
    tl.to('.gsap', {opacity: 1, duration: 1, delay: 1})
}

}
}