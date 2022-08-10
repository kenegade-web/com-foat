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
    gsap.set('html', {'--armOpacity': 1})
    gsap.set('html', {'--arm1': '-125%'})
    gsap.set('html', {'--arm2': '-125%'})
    gsap.set('html', {'--arm3': '-125%'})
    gsap.set('.game-module > div', {y: '-100vh'})
    gsap.set('.question-module .question', {y: '100%', opacity: 0})
    gsap.set('.game-module .response', {opacity: 0, y: '-25%'})
},

playPhones() {
    const tl = gsap.timeline()
    tl.to('.game-module > div', {y: 0, duration: 1.5, stagger: 0.25, ease: 'bounce.in'})
      .to('html', {'--arm1': '-300%', duration: 1, ease: 'bounce.out'})
      .to('html', {'--arm2': '-300%', duration: 1, ease: 'bounce.out'}, '-=0.75')
      .to('html', {'--arm3': '-300%', duration: 1, ease: 'bounce.out'}, '-=0.75')
      .to('html', {'--armOpacity': 0, duration: 0.25}, '-=0.25')
      .to('.question-module .question', {y: 0, opacity: 1, duration: 2, ease: 'circ.out'}, '-=1')
      .add((() => {this.$store.commit('setActive', false)}), '-=4')
},

resetPhones() {
    const tl = gsap.timeline({onComplete: () => this.playPhones()})
    tl.to('.game-module > div', {opacity: 0, duration: 0.5})
      .to('.game-module > div', {y: '-100vh', opacity: 1, duration: 0})
      .to('html', {'--arm1': '-125%', duration: 0}, '<')
      .to('html', {'--arm2': '-125%', duration: 0}, '<')
      .to('html', {'--arm3': '-125%', duration: 0}, '<')
      .to('html', {'--armOpacity': 1, duration: 0}, '<')
      .to('.game-module .response', {opacity: 0, duration: 0.25}, '<')
      .to('.active', {x: 0, duration: 0}, '<')
      .to('html', {'--iconOpacity': 0, duration: 0}, '<')
},

nextPhones() {
    const tl = gsap.timeline({onComplete: () => this.playPhones()})
    tl.to('.game-module > div', {opacity: 0, duration: 0.5})
      .to('.game-module > div', {y: '-100vh', opacity: 1, duration: 0})
      .to('html', {'--arm1': '-125%', duration: 0}, '<')
      .to('html', {'--arm2': '-125%', duration: 0}, '<')
      .to('html', {'--arm3': '-125%', duration: 0}, '<')
      .to('html', {'--armOpacity': 1, duration: 0}, '<')
      .to('.question-module .question', {y: '100%', opacity: 0, duration: 0}, '<')
      .to('.game-module .response', {opacity: 0, duration: 0}, '<')
      .to('.active', {x: 0, duration: 0}, '<')
      .to('html', {'--iconOpacity': 0, duration: 0}, '<')
},

removePhones() {
    const active = this.$el.querySelector('.active')
    const tl = gsap.timeline()
    tl.to('.game-module > div:not(.active)', {opacity: 0, duration: 0.25})
      .to(active, {
            x: active.classList.contains('right')
                ? '-210%' : active.classList.contains('center')
                ? '-110%' : '-10%', duration: 1, ease: 'circ.out'
            })
      .to('.question-module .question', {y: '100%', opacity: 0, duration: 1}, '<')
      .to('.game-module .response', {y: 0, opacity: 1, duration: 1})

    //   .to(['.game-module .left', '.game-module .center', '.game-module .right'], {y: '-100vh', opacity: 1, duration: 0})
    //   .to('html', {'--arm1': '-125%', duration: 0}, '<')
    //   .to('html', {'--arm2': '-125%', duration: 0}, '<')
    //   .to('html', {'--arm3': '-125%', duration: 0}, '<')
    //   .to('html', {'--armOpacity': 1, duration: 0}, '<')
    //   .to('.question-module .question', {y: '100%', opacity: 0, duration: 0}, '<')
},

clearClasses() {
    setTimeout(() => {
        // smells
        this.$el.querySelectorAll('.correct').forEach((el) => {
            el.classList.remove('correct')
        })
        this.$el.querySelectorAll('.incorrect').forEach((el) => {
            el.classList.remove('incorrect')
        })
        this.$el.querySelectorAll('.active').forEach((el) => {
            el.classList.remove('active')
        })
    }, 1000)
},

addClasses() {
    this.$el.querySelectorAll('.game-module .left').forEach((el) => {
        el.classList.add('active', 'incorrect')
    })
},

playIcons() {
    gsap.to('html', {'--iconOpacity': 1, duration: 0.25, delay: 0.25})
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