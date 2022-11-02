import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { mapState } from 'vuex'
gsap.registerPlugin(CustomEase)
const colors = ['','#ffc21c', '#ff600a', '#e6004d', '#683eff']
const bgColors = ['','rgb(255 194 28 / 10%)', 'rgb(255 96 10 / 10%)', 'rgb(230 0 77 / 10%)', 'rgb(104 62 255 / 10%)']
const right = '#04e73d'
const wrong = '#ff0b0b'
    // screens
const view = '.view'
const screen = '.screen'
const v1 = '.view:nth-of-type(1) .screen'
const v2 = '.view:nth-of-type(2) .screen'
const v3 = '.view:nth-of-type(3) .screen'
const v4 = '.view:nth-of-type(4) .screen'
const v5 = '.view:nth-of-type(5) .screen'
const v6 = '.view:nth-of-type(6) .screen'
const s1 = '.screen1'
const s2 = '.screen2'
const s3 = '.screen3'
const v1s1 = '.view1 .screen1'
const v1s2 = '.view1 .screen2'
const v1s3 = '.view1 .screen3'
const v2s1 = '.view2 .screen1'
const v2s2 = '.view2 .screen2'
const v2s3 = '.view2 .screen3'
const v3s1 = '.view3 .screen1'
const v3s2 = '.view3 .screen2'
const v3s3 = '.view3 .screen3'
const v1Color = '.view1 .screen .path'
const v2Color = '.view2 .screen .path'
const v3Color = '.view3 .screen .path'
const v4Color = '.view4 .screen .path'
const v5Color = '.view5 .screen .path'
const v6Color = '.view6 .screen .path'
const glow = '.view .screen .path1'
const v1glow = '.view1 .screen .path1'
const v2glow = '.view2 .screen .path1'
const v3glow = '.view3 .screen .path1'
const v1s1glow = '.view1 .screen1 .path1'
const v1s2glow = '.view1 .screen2 .path1'
const v1s3glow = '.view1 .screen3 .path1'
const v2s1glow = '.view2 .screen1 .path1'
const v2s2glow = '.view2 .screen2 .path1'
const v2s3glow = '.view2 .screen3 .path1'
const v3s1glow = '.view3 .screen1 .path1'
const v3s2glow = '.view3 .screen2 .path1'
const v3s3glow = '.view3 .screen3 .path1'
    // circle
const circle = '.categorymap-module'
const circleOuter = '.circle-module'
const circleInner = '.circle-module .minimap-module .map svg '
const category = '.circle-module .group.top:not(.glow)'
const categoryGlow = '.circle-module .group.top.glow'
    // hud
const hud = '.hud-screen'
const hudButton = '.hud-screen .button button'
const hudButtonOnly = '.hud-screen .button button:not(.glow)'
const hudButtonGlow = '.hud-screen .button button.glow'
const letterButton = '.hud-screen .button.letter'
const nextButton = '.hud-screen .button.next'
    // howto
const steps = '.steps'
const card = '.card'
const card1 = '.card1'
const card2 = '.card2'
const card3 = '.card3'
    // question
const question = '.questions'
const result = '.result'
const progress = '.result .progress'
const fact = '.fact'
    //map
const map = '.minimap-module .map'
const mapGlow = '.minimap .glow path'
const catGlow = '.circle-module .minimap .glow path'
const mapPath = '.minimap .group:not(.center) path'
const mapCenter = '.map svg .center path'
const m1 = '.minimap .map1 path'
const m2 = '.minimap .map2 path'
const m3 = '.minimap .map3 path'
const m1p1 = '.minimap .map1 path.path1'
const m1p2 = '.minimap .map1 path.path2'
const m1p3 = '.minimap .map1 path.path3'
const m2p1 = '.minimap .map2 path.path1'
const m2p2 = '.minimap .map2 path.path2'
const m2p3 = '.minimap .map2 path.path3'
const m3p1 = '.minimap .map3 path.path1'
const m3p2 = '.minimap .map3 path.path2'
const m3p3 = '.minimap .map3 path.path3'
const m4p1 = '.minimap .map4 path.path1'
const m4p2 = '.minimap .map4 path.path2'
const m4p3 = '.minimap .map4 path.path3'
    // lights
const flashes = '.flashes path'
    // ease
const bounce = 'M0,0 C0.14,0 0.201,0.436 0.224,0.561 0.26,0.76 0.272,0.93 0.272,1 0.316,0.922 0.362,0.823 0.416,0.772 0.506,0.684 0.577,0.751 0.59,0.76 0.666,0.81 0.719,0.981 0.726,0.998 0.788,0.914 0.872,0.934 0.894,0.946 0.944,0.972 1,1.1 1,1.1'
const back = 'M0,0 C0.14,0 0.242,0.438 0.272,0.561 0.313,0.728 0.354,0.963 0.362,1 0.37,0.985 0.414,0.873 0.455,0.811 0.51,0.726 0.573,0.753 0.586,0.762 0.662,0.812 0.719,0.981 0.726,0.998 0.836,1.022 0.891,1.068 0.91,1.082 0.929,1.096 0.94,1.019 0.954,1.032 0.965,1.028 0.969,1.01 0.984,1.01 0.999,1.01 1,1 1,1'
    // ANIMATIONS
export const animations = {
    computed: {
        ...mapState(['currentCategory', 'currentLevel', 'totalCorrect', 'categoryComplete', 'categoryIncomplete']),
    },
    methods: {
        // START
        setStart() {
            this.setScreens()
            this.setHud()
            this.setFade()
            gsap.set(hud, {
                opacity: 0,
                scale: 0.5,
            })
            gsap.set(screen, {
                opacity: 0,
            })
            // gsap.set(bgStart, {
            //     transformOrigin: '50% 50%',
            // })
            // colors.forEach((_, i) => {
            //     gsap.set(`.view${i + 1} .screen .path`, {
            //         // stroke: colors[i],
            //         stroke: 'white',
            //     })
            // })
        },
        playStart() {
            this.$store.commit('handleVideo', 'pause')

            const tl = gsap.timeline({ delay: 0.5 })
            tl.to(screen, {
                    duration: 3,
                    ease: 'sine.inOut',
                    rotationY: '+=420',
                })
            tl.to(glow, {
                    filter: 'url(#blur)',
                    duration: 3
                }, '-=3')
                .to(s1, {
                    opacity: 0.85,
                    duration: 3
                }, '-=3')
                .to(s2, {
                    opacity: 0.65,
                    duration: 3
                }, '-=3')
                .to(s3, {
                    opacity: 0.45,
                    duration: 3
                }, '-=3')
                .to(hud, {
                    scale: 1,
                    opacity: 1,
                    duration: 1,
                    rotate: 0,
                    ease: 'bounce.out'
                }, '+=0.75')
                .to(hudButton, {
                    duration: 1.5,
                    ease: 'bounce.out'
                }, '-=1.25')
                .from('.device', {
                    x: '200%',
                    opacity: 0,
                    duration: 2,
                    ease: 'elastic.inOut',
                    }, '-=3')
                .add(() => this.$store.commit('handleVideo', 'play'), '-=0.5')
                .add((() => this.handleFreeze(false)), '-=0.1')
        },
        // HOWTO
        setHowTo() {
            this.setCards()
        },
        playHowTo() {
            this.handleFreeze(true)
            const tl = gsap.timeline({ onComplete: () => this.handleFreeze(false) })
            tl.to(card, {
                    rotationY: '+=60',
                    duration: 1.5,
                    ease: 'sine.inOut'
                }, '+=0.5')
                // .to(circle, {
                //     scale: 2.25,
                //     y: 50,
                //     ease: 'sine.inOut',
                //     duration: 1
                // }, '-=2')
                // .to(bgStart, {
                //     scale: '1.2',
                //     y: -20,
                //     ease: 'sine.inOut',
                //     duration: 1
                // }, '-=2')
                .add(() => this.hudOpen())
                .to(hud, {
                    opacity: 1,
                    scale: 1,
                }, '+=0.65')
        },

        setFade() {
            gsap.set('.bg-color', {
                y: '-100%',
                })
        },

        playFade(val) {
        const tl = gsap.timeline()


        if(val === 'start') {
            tl.to('.device', {
                x: '-100vw',
                duration: 4,
                ease: 'elastic.out',
            })
            .to(hud, {
                opacity: 0,
                duration: 0.1
            }, '<')
            tl.to('.bg-color', {
                y: 0,
                duration: 4,
                }, '-=3.75')
        } else if(typeof val === 'number') {
            tl.to('.bg-color', {
                y: val === 1 ? '-=36%' : '-=28%',
                duration: 4,
                })

        } else {
            tl.to('.bg-color', {
                y: 0,
                duration: 4,
                }, '-=3.75')
        }

        },
        // SELECT
        setSelect() {
            this.setHud()
            gsap.set(catGlow, {
                filter: 'url(#blur2)'
            })
            gsap.set(circleInner, {
                width: 'auto',
                height: 'auto',
                rotation: '-180deg'
            })
            gsap.set(hudButtonGlow, {
                opacity: 0,
            })
            gsap.set('.device', {
                x: '-100%',
                opacity: 1,
                })
            // gsap.set(`${category} path`, {
            //     fill: 'white'
            // })
            // gsap.set(`${categoryGlow} path`, {
            //     fill: 'white',
            // })
            // gsap.set(category, {
            //     opacity: 0.25
            // })
            // gsap.set(categoryGlow, {
            //     opacity: 0
            // })
            this.setCircle()
        },
        playSelect() {
            this.spinCircle('90')
            this.handleFreeze(true)
            const tl = gsap.timeline({ onComplete: () => this.handleFreeze(false) })
            tl.to(circleOuter, {
                    opacity: 1,
                    duration: 1,
                    x: '20%',
                    ease: 'sine.inOut'
                })
                .from('.device', {
                    x: '200%',
                    opacity: 0,
                    duration: 2,
                    ease: 'elastic.inOut',
                    }, '<')
                .add(() => this.hudOpen())
                .addLabel('open')
                .add(() => this.$store.dispatch('audio/handleAudio', {
                    mode: 'play',
                    audioId: 'section_light_up',
                }), "'+=1'")
                
                .to(hudButtonGlow, {
                    stagger: 0.5,
                    opacity: 1,
                    // borderColor: i => colors.slice(1,5)[i],
                    borderColor: 'white',
                }, 'open-=0.5')
                .to(hudButtonOnly, {
                    stagger: 0.5,
                    // borderColor: i => colors.slice(1,5)[i],
                    borderColor: 'white',
                }, 'open')
                // .to(category, {
                //     stagger: 0.5,
                //     opacity: 1,
                // }, 'open')
                // .to(categoryGlow, {
                //     stagger: 0.5,
                //     opacity: 1,
                // }, 'open')
                
                // .add(() => this.setCategory(), 'open-=0.15')
        },
        // QUESTION
        setQuestion(val) {
            let arr = colors.slice(0, 4)
                // set colors

                // hide question
            gsap.set(question, {
                opacity: 0,
            })

            //
            gsap.set(glow, {
                filter: 'url(#blur)'
            })
            gsap.set(s1, {
                opacity: 0.85,
                duration: 3
            }, )
            gsap.set(s2, {
                opacity: 0.65,
                duration: 3
            })
            gsap.set(s3, {
                opacity: 0.45,
                duration: 3
            })

            gsap.set(`.${this.currentCategory} .view${this.currentCategory.slice(-1)} .screen1 .path`, {
                stroke: colors[this.currentCategory.slice(-1)]
            })
            // gsap.set(`.${this.currentCategory} .view${this.currentCategory.slice(-1)} .screen1 .path2`, {
            //     fill: bgColors[this.currentCategory.slice(-1)]
            // })
            // setTimeout(() => {

            //     // set fake view to last color in order
            //     const lastColor = document.querySelector('.view:nth-of-type(4) .screen path')
            //     gsap.set(`${v6} .path`, {
            //         // stroke: lastColor.style.stroke,
            //         // stroke: 'white',
            //     })
            // }, 5);

        },
        playQuestion() {
            this.handleFreeze(true)
            this.playDevice()
            const tl = gsap.timeline({ onComplete: () => this.handleFreeze(false) })
            .add((() => this.spinScreens('60')), '<')
            tl.to(question, {
                    opacity: 1,
                    duration: 2,
                }, 2.25)
                .fromTo(hud, {
                    opacity: 0,
                }, {
                    opacity: 1,
                    duration: 0.5,
                    y: 0,
                    ease: 'sine.out'
                }, '-=2.5')

        },
        // FLASHES
        setFlashes() {
            gsap.set(flashes, {
                opacity: 0
            })
        },
        playFlashes() {
            gsap.fromTo(flashes, {
                opacity: 0
            }, {
                opacity: Math.random() * (0.5 - 0.2) + 0.5,
                stagger: {
                    each: Math.random() * (0.05 - 0.1) + 0.1,
                    from: 'random',
                },
                duration: Math.random() * (0.05 - 0.15) + 0.1,
                yoyo: true,
                repeat: -1,
                repeatRefresh: true,
                ease: 'slow.inOut',
            })
        },
        playDevice() {
            
            gsap.to('.device', {
                x: '-200%',
                opacity: 0,
                duration: 4,
                ease: 'elastic.out',
            })
            gsap.to(circleOuter, {
                x: 0,
                duration: 1,
                ease: 'sine.out',
            })
            // gsap.to(circle, {
            //     opacity: 0,
            //     duration: 0.5,
            //     delay: 1,
            //     ease: 'sine.out',
            // })
        },
        playNext(val) {
            gsap.set(fact, {
                opacity: 0,
            })
            const tl = gsap.timeline()
            tl.add(() => this.spinScreens('60'))
                .add(() => this.spinMap('90'), '<')
                .to(nextButton, {
                    display: 'none',
                    duration: 0
                }, '<')
                .to(question, {
                    opacity: 1,
                    duration: 0.5,
                }, '+=3')
                .add((() => this.hudOpen()), '-=1.5')

            gsap.to([v5, v6], { opacity: 0 })
            gsap.set(hudButton, { clearProps: 'all' })

        },
        playCorrect(val, category, view) {
            this.handleFreeze(true)
            const tl = gsap.timeline({ onComplete: () => this.handleFreeze(false) })
            tl.to([val, val.nextElementSibling], {
                    borderColor: right,
                    duration: 0.25,
                    repeat: 5,
                    repeatDelay: 0.1,
                    yoyo: true
                })
                .to(`#id-${val.id}`, {
                    backgroundColor: right,
                    duration: 0.25,
                    repeat: 5,
                    repeatDelay: 0.1,
                    yoyo: true
                }, '<')
                .to(`.${category} .view${view} .screen1 .path`, {
                    stroke: right,
                    duration: 0.25,
                    repeat: 5,
                    repeatDelay: 0.1,
                    yoyo: true
                }, '<')
                // .to(`.${category} .view${view} .screen1 .path`, {
                //     stroke: colors[+category.slice(-1)],
                //     duration: 0.25,
                // })
                .add(() => this.playFade(this.totalCorrect))
                // show result
                .to(question, {
                    opacity: 0,
                    duration: 0.75,
                }, '+=0.25')
                .to(result, {
                    opacity: 1,
                    duration: 0.75,
                }, '<')
                .to(progress, {
                    width: '60%',
                    duration: 3.5,
                    ease: 'sine.out',
                })
                .add((() => this.hudSwitch(3)), '-=4')
                .add((() => this.$store.commit('handleNextQuestion', true)), '-=0.5')
        },
        playIncorrect(val, category, view, correct) {
            this.handleFreeze(true)
            const tl = gsap.timeline({ onComplete: () => this.handleFreeze(false) })
            tl.to([val, val.nextElementSibling], {
                    borderColor: wrong,
                    duration: 0.25,
                    repeat: 5,
                    repeatDelay: 0.1,
                    yoyo: true
                })
                .to(`#id-${val.id}`, {
                    backgroundColor: wrong,
                    duration: 0.25,
                    repeat: 5,
                    repeatDelay: 0.1,
                    yoyo: true
                }, '<')
                .to(`#id-${correct}`, {
                    backgroundColor: '#11e145',
                    duration: 0.25,
                }, '<')
                .to(`.${category} .view${view} .screen1 .path`, {
                    stroke: wrong,
                    duration: 0.25,
                    repeat: 5,
                    repeatDelay: 0.1,
                    yoyo: true
                }, '<')  
                // .to(`.minimap .map${category.slice(-1)} .path${view}`, {
                //     stroke: 'white',
                //     fill: 'white',
                //     duration: 0.25,
                // }, '<')        
                // show result
                .to(question, {
                    opacity: 0,
                    duration: 0.75,
                })
                .to(result, {
                    opacity: 1,
                    duration: 0.75,
                }, '<')
                .to(progress, {
                    width: '60%',
                    duration: 3.5,
                    ease: 'sine.out',
                })
                .add((() => this.hudSwitch(3)), '-=4')
                .add((() => this.$store.commit('handleNextQuestion', true)), '-=0.5')
                .set([`#id-${correct}`, `#id-${correct} ~ span`], { clearProps: 'backgroundColor' })
        },
        dropScreens(category, view, level) {
            this.handleFreeze(true)
            const tl = gsap.timeline({ onComplete: () => this.handleFreeze(false) })
                // drop screens
            tl.to(`.${category} .view${view} .screen1`, {
                    y: '80vh',
                    rotateZ: Math.floor(Math.random() * (5 - -5 + 1)) + -5,
                    ease: CustomEase.create('custom', back),
                    duration: .75,
                })
                .to(`.${category} .view${view} .screen${level + 1}`, {
                    scale: 1,
                    y: 0,
                    z: 0,
                    opacity: 0.85,
                    duration: 0.5
                }, '-=0.25')
                .to(`.${category} .view${view} .screen${level + 2}`, {
                    scaleX: '-=0.075',
                    y: -35,
                    z: -5,
                    opacity: 0.65,
                    duration: 0.5
                }, '-=0.5')
                .set(`.${category} .view${view} .screen1`, {
                    opacity: 0,
                    y: 0,
                    rotateZ: 0,
                })
                .to(hud, {
                    opacity: 0,
                    duration: 0.5,
                }, '-=1.5')
                // hide result
                .to(question, {
                    opacity: 1,
                    duration: 0.5,
                })
                .to(result, {
                    opacity: 0,
                    duration: 0.5,
                }, '<')
                // switch buttons
                .add((() => this.$store.commit('handleNextQuestion', false)))
                .to(hud, {
                    opacity: 1,
                    duration: 0.5,
                    delay: .5
                })
                .set(progress, { clearProps: 'all' })
                // visibile if not last screen
            if (level !== 3) {
                tl.to(`.${category} .view${view} .screen1`, {
                        opacity: 1,
                        duration: 0.25,
                    })
                    .to(`.${category} .view${view} .screen${level + 1}`, {
                        opacity: 0,
                        duration: 0.25,
                    })
            }
        },
        showFact(category, view) {
            const tl = gsap.timeline()
            tl.to(['.bg-category', '.bg-color'], {
                opacity: 0,
                duration: 1,
            })
            // show fact
            .to(`.${category} .view${view} .screen1`, {
                opacity: 1,
                duration: 0,
            }, '<')
            .to(`.${category} .view${view} .screen1 path`, {
                opacity: 0,
                duration: 0,
            }, '<')
            .to(question, {
                    opacity: 0,
                    duration: 0.25,
                }, '<')
                .to(result, {
                    opacity: 0,
                    duration: 0.25,
                }, '<')
                .to(fact, {
                    opacity: 1,
                    duration: 0.5,
                }, '<')
        },
        setEnd() {

        },
        playEnd() {
            // console.log(val)
            this.handleFreeze(true)
            const tl = gsap.timeline({ onComplete: () => this.handleFreeze(false) })
            tl.to([question, result, fact, '.bg-color','.bg-category'], {
                opacity: 0,
                duration: 0.5,
            }, '<')
            .add((() => this.hudClose()), '+=0.5')
            .to(screen, {
                duration: 3,
                ease: 'sine.inOut',
                rotationY: '+=840',
                opacity: 0,
            }, '<')
            // .add(() => this.setScreens(), '-=1')
            .add((() => this.$store.commit('handleView', 'end')))
            .to('.end-title', {
                display: 'flex',
                duration: 0
            }, '<')
            .to('.end-title', {
                opacity: 1,
                duration: 1,
            }, '+=0.5')
            // tl.to([val, val.nextElementSibling], {
            //         //borderColor: status === 'correct' ? right : wrong,
            //         duration: 0.25,
            //         repeat: 5,
            //         repeatDelay: 0.1,
            //         yoyo: true
            //     })
                // tl.to(['.bg-color','.bg-category'], {
                //     opacity: 0,
                //     duration: 1
                // }, '<')
                // .to(`#id-${val.id}`, {
                //     //color: status === 'correct' ? right : wrong,
                //     duration: 0.25,
                //     repeat: 5,
                //     repeatDelay: 0.1,
                //     yoyo: true
                // }, '<')
                // .to(`.${category} .view${view} .screen1 .path`, {
                //     //stroke: status === 'correct' ? right : wrong,
                //     duration: 0.25,
                //     repeat: 5,
                //     repeatDelay: 0.1,
                //     yoyo: true
                // }, '<')
                // show result
                // .to(question, {
                //     opacity: 0,
                //     duration: 0.75,
                // }, '<')
                // .to([result, fact], {
                //     opacity: 0,
                //     duration: 0.75,
                // }, '<')
                // drop screens
            // tl.to(`.${category} .view${view} .screen1`, {
            //         y: '80vh',
            //         rotateZ: Math.floor(Math.random() * (5 - -5 + 1)) + -5,
            //         ease: CustomEase.create('custom', bounce),
            //         duration: 1,
            //     }, '+=2.5')
            //     .to(progress, {
            //         width: '60%',
            //         duration: 3.5,
            //         ease: 'sine.out',
            //     }, '-=4')
                // .set(fact, { opacity: 0, display: 'none' })
                // .set(progress, { clearProps: 'all' })
                // .to(`.${category} .view${view} .screen${level + 1}`, {
                //     scale: 1,
                //     y: 0,
                //     z: 0,
                //     opacity: 0,
                //     duration: 0.5
                // }, '-=0.25')
                // .to(`.${category} .view${view} .screen${level + 2}`, {
                //     opacity: 0,
                //     duration: 0.5
                // }, '-=0.5')
                // .set(`.${category} .view${view} .screen1`, {
                //     opacity: 0,
                //     y: 0,
                //     rotateZ: 0,
                // })
                // hide result

                // .to('.question-title', {
                //     opacity: 0,
                //     duration: 0.5,
                // }, '<')
                // .to(['.question-title'], {
                //     display: 'none',
                //     duration: 0
                // }, '<')
                // .to('.end-title', {
                //     display: 'flex',
                //     duration: 0
                // }, '<')
                // .to('.end-title', {
                //     opacity: 1,
                //     duration: 1,
                // }, '+=0.5')
                // .to(screen, {
                //     duration: 3,
                //     ease: 'sine.inOut',
                //     rotationY: '+=840',
                // }, '-=1.5')
                // .add(() => this.setScreens(), '-=2.5')
                // .add((() => this.$store.commit('handleView', 'end')), '-=3')

            // colors.forEach((color) => {
            //     tl.to(`${screen} path`, {
            //             duration: 0.5,
            //             repeat: 10,
            //             yoyo: true,
            //             stroke: color,
            //         }, '<')
            //         .to(screen, {
            //             opacity: 0,
            //             duration: 2,
            //         }, '<')
            // })
        },
        setMap() {
            gsap.set(map, {
                rotate: 90
            })
            gsap.set(mapCenter, {
                fill: 'white'
            })
            gsap.set(mapGlow, {
                filter: 'url(#blur)'
            })

        },
        playMap() {
            this.fadeInMap()
            const tl = gsap.timeline()
            tl.to(map, {
                rotate: 0,
                duration: 3,
                ease: 'expo.out'
            }, 0.75)
        },
        // SETUP
        setHud() {
            gsap.set(hud, {
                visibility: 'visible',
                z: 100
            })
        },
        setScreens() {
            gsap.set(view, {
                perspective: 1000,
                transformStyle: 'preserve-3d',
                rotateX: -15,
            })
            gsap.set(screen, {
                transformOrigin: '50% 100% 950',
                scale: 1,
                opacity: 1
            })
            gsap.set(s2, {
                scaleX: '+=0.075',
                y: -35,
                z: -5,
            })
            gsap.set(s3, {
                scaleX: '+=0.15',
                y: -70,
                z: -10,
            })
            gsap.set(v1, {
                rotationY: 300,
            })
            gsap.set(v2, {
                rotationY: 240,
            })
            gsap.set(v3, {
                rotationY: 180,
            })
            gsap.set(v4, {
                rotationY: 120,
            })
            gsap.set(v5, {
                rotationY: 60,
            })
            gsap.set(v6, {
                rotationY: 0,
            })
        },
        setCards() {
            gsap.set(steps, {
                perspective: 1500,
                transformStyle: 'preserve-3d',
                rotateX: -15,
            })
            gsap.set(card, {
                transformOrigin: '50% 100% 1400',
                scale: 1,
            })
            gsap.set(card1, {
                rotationY: 15,
            })
            gsap.set(card2, {})
            gsap.set(card3, {
                rotationY: -15,
            })
            gsap.set(card, {
                rotationY: '+=300',
            })
        },
        setCircle() {
            gsap.set(circleInner, {
                opacity: 1
            })
            // gsap.set(circle, {
            //     opacity: 1,
            // })
            gsap.set(circleOuter, {
                x: 0,
                opacity: 0,
            })
            // this.setCircleColors()
        },
        setCircleColors() {
            // colors.forEach((_, i) => {
            //     gsap.set(`.circle-module .group.top${i + 1} path`, {
            //         fill: 'white'
            //     })
            // })
            // this.categoryComplete.forEach((n) => {
            //     gsap.set(`.circle-module .group.top${n} path`, {
            //         fill: colors[n]
            //     })
            // })
            // // this.categoryIncomplete.forEach((n) => {
            // //     gsap.set(`.circle-module .group.top${n} path`, {
            // //         fill: colors[n]
            // //     })
            // // })
            // gsap.set(`.circle-module .group.center path`, {
            //     fill: 'white'
            // })
            // gsap.set(`.circle-module .group.center.glow path`, {
            //     filter: 'url(#blur2)'
            // })
        },
        setCategory() {
            // colors.forEach((_, i) => {
            //     gsap.to(`.circle-module .group.top${i + 1} path`, {
            //         duration: 0.5,
            //         delay: 0.25,
            //     })
            //     gsap.set(`.circle-module .group.top${i + 1}.glow path`, {
            //         filter: 'url(#blur2)',
            //         opacity: 0.35
            //     })
            // })
            
        },
        resetSelect() {
            this.setCircleColors()
            const tl = gsap.timeline()
            tl.to(['.bg-category'], {
                opacity: 1,
                duration: 1,
            })
            .to(['.bg-color'], {
                opacity: 1,
                y: 0,
                duration: 1,
            }, '<')
            .to(['.fact'], {
                opacity: 0,
                duration: 0.5,
            })
            // this.spinCircle('reset-select')
        },
        // ACTIONS
        fadeIn(val) {
            gsap.fromTo(`${val}`, {
                opacity: 0
            }, {
                opacity: 1,
                delay: 1,
                duration: 1
            })
        },
        fadeOutIn(val) {
            const tl = gsap.timeline()
            tl.to(`${val}`, {
                    opacity: 0,
                    duration: 1
                })
                .to(`.${val}`, {
                    opacity: 1,
                    duration: 1.75,
                    delay: 1
                })
        },
        fadeInMap() {
            gsap.fromTo(map, {
                opacity: 0
            }, {
                opacity: 1,
                delay: 1,
                duration: 1
            })
        },
        hudOpen() {
            const tl = gsap.timeline()
            tl.to(hud, {
                duration: 0.5,
                ease: 'sine.out'
            })
        },
        hudClose() {
            const tl = gsap.timeline()
            tl.to(hud, {
                duration: 0.5,
                ease: 'sine.in'
            })
        },
        hudSwitch(val) {
            const tl = gsap.timeline()
            tl.to(hud, {
                    y: '100%',
                    duration: 0.5,
                    ease: 'sine.in'
                })
                .to(hud, {
                    y: 0,
                    duration: 0.5,
                    delay: val,
                    ease: 'sine.out'
                })
        },
        spinScreens(val) {
            this.handleFreeze(true)
            const tl = gsap.timeline({ onComplete: () => this.handleFreeze(false) })
                // argumeny is a number
            if (Number(val)) {
                tl.to(screen, {
                        rotationY: `+=${val}`,
                        duration: 3,
                        ease: 'expo.out'
                    })
                    // argument is category string / category position
            } else {
                let obj = { 'category-1': '60', 'category-2': '120', 'category-3': '180', 'category-4': '240' }
                tl.to(screen, {
                    rotationY: `+=${obj[val]}`,
                    duration: 1.5,
                    ease: 'expo.out'
                })
            }
        },
        spinCircle(val) {
            this.handleFreeze(true)
            const tl = gsap.timeline({ onComplete: () => this.handleFreeze(false) })
                // argumeny is a number
            if (Number(val)) {
                tl.to(circleInner, {
                        rotation: `+=${val}`,
                        duration: 3,
                        ease: 'expo.out'
                    })
                    // argument is category string / category position
            } else {
                let obj = { 'category-1': '-=180', 'category-2': '-=90', 'category-3': '-=180', 'category-4': '-=180', 'reset-select': '-=360' }
                tl.to(circleInner, {
                    rotation: `${obj[val]}`,
                    duration: 3,
                })
            }
        },

        spinMap(val) {
            const tl = gsap.timeline()
                // argumeny is a number
            if (Number(val)) {
                tl.to(map, {
                        rotation: `+=${val}`,
                        duration: 3,
                        ease: 'expo.out'
                    })
                    // argument is category string / category position
            } else {
                let obj = { 'category-1': '0', 'category-2': '-90', 'category-3': '180', 'category-4': '-270' }

                tl.to(map, {
                    rotation: `${obj[val]}`,
                    duration: 3,
                    ease: 'expo.out'
                })
            }
        },

        // HANDLERS
        handleFreeze(val) {
            this.$store.commit('handleFreeze', val)
        },
        // UNUSED
        dropScreensOld() {
            const tl = gsap.timeline({ onComplete: () => this.handleFreeze(false) })
            tl.to(v1s1, {
                    y: '80vh',
                    rotateX: -4,
                    ease: CustomEase.create('custom', bounce),
                    duration: 1,
                })
                .to(v1s2, {
                    scale: 1,
                    y: 0,
                    z: 0,
                    opacity: 0.85,
                    duration: 0.5
                }, '-=0.25')
                .to(v1s3, {
                    scaleX: '-=0.075',
                    y: -35,
                    z: -5,
                    opacity: 0.65,
                    duration: 0.5
                }, '-=0.5')
                .to(v1s2, {
                    y: '80vh',
                    rotateZ: 5,
                    ease: CustomEase.create('custom', bounce),
                    duration: 1,
                })
                .to(v1s3, {
                    scale: 1,
                    y: 0,
                    z: 0,
                    opacity: 0.85,
                    duration: 0.5
                }, '-=0.25')
                .to(v1s1, {
                    y: '80vh',
                    rotateZ: -5,
                    ease: CustomEase.create('custom', bounce),
                    duration: 1,
                })
        },

        // EXAMPLES
        example() {
            const tl = gsap.timeline({
                repeat: -1,
                repeatDelay: 0.25,
                onComplete: () => { this.handleFreeze(false) },
            })
            tl.to(screen, {
                rotationY: '+=60',
                duration: 3,
                ease: 'expo.out',
            })
            tl.to(v2glow, {
                filter: 'url(#blur)',
                stagger: 0.25,
            }, '-=1')
            tl.to(v2s1, {
                y: '80vh',
                rotateX: -4,
                ease: CustomEase.create('custom', bounce),
                duration: 1,
            })
            tl.to(v2s1glow, {
                filter: 'none',
                opacity: 0,
            }, '-=0.5')
            tl.set(v2s1, {
                opacity: 0,
            })
            tl.to(v2s2, {
                scale: 1,
                y: 0,
                z: 0,
                duration: 1,
            }, '-=0.5')
            tl.to(v2s3, {
                scaleX: '-=0.075',
                y: -35,
                z: -5,
                duration: 1,
            }, '-=1')
            tl.to(v2s2, {
                y: '80vh',
                rotateZ: 5,
                ease: CustomEase.create('custom', bounce),
                duration: 1,
            }, '-=0.25')
            tl.to(v2s2glow, {
                css: {
                    filter: 'none'
                },
            }, '-=0.5')
            tl.set(v2s2, {
                opacity: 0,
            })
            tl.to(v2s3, {
                scale: 1,
                y: 0,
                z: 0,
                duration: 1,
            }, '-=0.5')
            tl.to(v2s3, {
                y: '80vh',
                rotateZ: -5,
                ease: CustomEase.create('custom', bounce),
                duration: 1,
            }, '-=0.25')
            tl.to(v2s3glow, {
                filter: 'none',
            }, '-=0.5')
            tl.set(v2s3, {
                opacity: 0,
            })
        },
        example2() {
            const tl = gsap.timeline({
                onComplete: () => { this.handleFreeze(false) },
            })
            tl.to(screen, {
                    rotationY: '+=420',
                    duration: 3,
                    ease: 'sine.inOut'
                })
                .to(view, {
                    duration: 1,
                    ease: 'sine.inOut'
                }, '-=3')
                .to(view, {
                    duration: 1,
                    ease: 'sine.inOut',
                }, '-=2')
                .to(v1glow, {
                    filter: 'url(#blur)',
                    stagger: 0.25,
                }, '+=0.5').add(() => this.dropScreensOld(1)).to(screen, {
                    rotationY: '+=60',
                    duration: 1,
                    ease: 'sine.inOut',
                }, '+=3')
                .to(v2glow, {
                    filter: 'url(#blur)',
                    stagger: 0.25,
                }, '+=0.5')
        },
    },
}