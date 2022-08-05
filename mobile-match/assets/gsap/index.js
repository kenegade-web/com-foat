import gsap from 'gsap'

export const animations = {
mounted() {
    this.setFade()
},

methods: {

playView() {
    const tl = gsap.timeline()
    gsap.set(['.background-module', '.modal-module'], {opacity: 0, y: '3%'})
    tl.to(['.background-module', '.modal-module'], {opacity: 1, y: 0, duration: 1})
},

setFade() {
    gsap.set('.main-screen', {
        y: '3%',
        opacity: 0,
        })
    gsap.set('.modal-module', {
        y: '6%',
        opacity: 0,
        })
    gsap.set('.background-module', {
        opacity: 0,
    })
},

playFade() {
    gsap.to('.main-screen', {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.5,
        })
    gsap.to('.modal-module', {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.5,
        })
    gsap.to('.background-module', {
        opacity: 1,
        duration: 3,
        clearProps: 'all',
    })
},

setPhones() {
    gsap.set(['.game-module .left', '.game-module .center', '.game-module .right'], {y: '-100vh'})
    gsap.set('.question-module .question', {y: '100%', opacity: 0})
    gsap.set('html', {'--armOpacity': 1})
},

playPhones() {
    const tl = gsap.timeline({onComplete: () => this.playQuestion()})
    tl.to(['.game-module .left', '.game-module .center', '.game-module .right'], {y: 0, duration: 1.5, stagger: 0.25, ease: 'bounce.in'})
      .to('html', {'--arm1': '-300%', duration: 1, ease: 'bounce.out'})
      .to('html', {'--arm2': '-300%', duration: 1, ease: 'bounce.out'}, '-=0.75')
      .to('html', {'--arm3': '-300%', duration: 1, ease: 'bounce.out'}, '-=0.75')
      .to('html', {'--armOpacity': 0, duration: 0.25}, '-=0.25')
      .to('.question-module .question', {y: 0, opacity: 1, duration: 2, ease: 'circ.out'}, '-=1')

},

setQuestion() {
    gsap.set('.question-module .question', {y: '100%', opacity: 0})
},

playQuestion() {
    const tl = gsap.timeline()
    tl.to('.question-module .question', {y: 0, opacity: 1, duration: 1, ease: 'circ.out'})
}

}
}