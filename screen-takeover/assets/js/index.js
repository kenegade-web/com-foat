import gsap from 'gsap'
import { CustomEase }
from 'gsap/CustomEase'

const colors = ['#ffc21c', '#00bb5d', '#e64f00', '#1f69ff', '#e64f00', '#1f69ff', ]
const right = '#00d435'
const wrong = '#da0000'
// screens
const view = '.view'
const screen = '.screen'
const v1 = '.view1 .screen'
const v2 = '.view2 .screen'
const v3 = '.view3 .screen'
const v4 = '.view4 .screen'
const v5 = '.view5 .screen'
const v6 = '.view6 .screen'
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

const circle = '.circle'
const circleOuter = '.circle-module'
const circleInner = '.circle svg '
const circleGlow = '.group.glow .path'

const category = '.circle-module .group.top:not(.glow)'
const categoryGlow = '.circle-module .group.top.glow'

// hud
const hud = '.hud-screen'
const hudButton = '.hud-screen .button button'
const hudButtonOnly = '.hud-screen .button button:not(.glow)'
const hudButtonGlow = '.hud-screen .button button.glow'
let toggleActive = false
// lights
const flashes = '.flashes path'
// howto
const steps = '.steps'
const card = '.card'
const card1 = '.card1'
const card2 = '.card2'
const card3 = '.card3'

// question
const question = '.questions'
//background
const bgStart = '.bg-start'
const bgSelect = '.bg-start'
// ease
const bounce = 'M0,0 C0.14,0 0.201,0.436 0.224,0.561 0.26,0.76 0.272,0.93 0.272,1 0.316,0.922 0.362,0.823 0.416,0.772 0.506,0.684 0.577,0.751 0.59,0.76 0.666,0.81 0.719,0.981 0.726,0.998 0.788,0.914 0.872,0.934 0.894,0.946 0.944,0.972 1,1.1 1,1.1'
// ANIMATIONS
export const animations = {
	methods: {
		setStartScreen() {
				// smells
				this.setScreens()
				this.setCircle()
				this.setHud()
				this.setFlashes()

				gsap.set(hud, {
					y: '-36vh',
					opacity: 0,
					scale: 0.5,
				})
				gsap.set(screen, {
					opacity: 0,
				})
        gsap.set(bgStart, {
          transformOrigin: '50% 50%',
        })
				colors.forEach((_, i) => {
					gsap.set(`.view${i + 1} .screen .path`, {
						stroke: colors[i],
					})
				})
			},
			playStartScreen() {
				this.flashLights()
						const tl = gsap.timeline({
							onComplete: () => this.handleFreeze(false),
							delay: 0.5,
						})
						tl.to(screen, {
							duration: 3,
							ease: 'sine.inOut',
							rotationY: '+=420',
						})
						.to(circleInner, {
							rotate: '-=90',
							opacity: 1,
							duration: 3,
							ease: 'sine.inOut',
						}, '-=3')
						tl.to(glow, {
								css: {
									filter: 'url(#blur)'
								},
								duration: 3
							}, '-=3').to(s1, {
								opacity: 0.85,
								duration: 3
							}, '-=3').to(s2, {
								opacity: 0.65,
								duration: 3
							}, '-=3').to(s3, {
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
					},

			setHowTo() {
				this.setFlashes()
				this.setCards()
			},
			playHowTo() {
				const tl = gsap.timeline({
							onComplete: () => this.handleFreeze(false),
						})
						tl.to(hud, {
							opacity: 0,
						})
				.to(card, {
							rotationY: '+=60',
							duration: 1.5,
							ease: 'sine.inOut'
						}, '+=0.5')
				.to(circle, {
							scale: 2.25,
							y: 50,
							ease: 'sine.inOut',
							duration: 1
						}, '-=2')
				.to(bgStart, {
							scale: '1.2',
							y: -20,
							ease: 'sine.inOut',
							duration: 1
						}, '-=2')
				.add(() => this.hudOpen())
				.to(hud, {
							opacity: 1,
							scale: 1,
						}, '+=0.65')
			  },

			setSelect() {
				this.setHud()
				gsap.set(circleOuter, {
					top: '94vh',
					opacity: 0,
					scale: 0.8
				})
				gsap.set(circleInner, {
					width: 'auto',
					height: 'auto',
				})
				gsap.set(circle, {
					y: '-48vh',
					rotateX: 13,				
					z: -25,
					scale: 2,
				})

				gsap.set(hudButtonGlow, {
					opacity: 0,
				})
				gsap.set(bgSelect, {
					scale: 1,
					opacity: 0,
					y: 0,
				})
				gsap.set(`${category} path`, {
					fill: '#b4badb'
				})
				gsap.set(`${categoryGlow} path`, {
					fill: '#b4badb'
				})
				gsap.set(category, {
					opacity: 0.25
				})
				gsap.set(categoryGlow, {
					opacity: 0
				})

				
				
			},
			playSelect() {
				const tl = gsap.timeline()
				tl.to(circleOuter, {
					opacity: 1,
					scale: 0.9,
					top: '90vh',
					duration: 1,
					ease: 'sine.inOut'
				})
				.to(bgSelect, {
						scale: 1.2,
						y: 0,
						opacity: 1,
						ease: 'sine.inOut',
						duration: 1
					}, '-=1')
				.add(() => this.hudOpen())
				.addLabel('open', '+=1')
				.to(hudButtonGlow, {
					stagger: 0.5,
					opacity: 1,
					borderColor: i => colors.slice(0,4)[i],
				}, 'open-=0.5')
				.to(hudButtonOnly, {
					stagger: 0.5,
					borderColor: i => colors.slice(0,4)[i],
				}, 'open')
				.to(category, {
					stagger: 0.5,
					opacity: 1,
				}, 'open')
				.to(categoryGlow, {
					stagger: 0.5,
					opacity: 1, 
				}, 'open')
				.add(() => this.setCategory(), 'open-=0.25')
			},

			setQuestionScreen(val) {
				// reorder colors array so first view is current category color
				let obj = {'category-1': 1, 'category-2': 2, 'category-3': 3, 'category-4': 4}
				let arr = colors.slice(0,4)
				arr = arr.concat(arr.splice(0,obj[val] - 1))
				// set colors
				arr.forEach((color, i) => {
					gsap.set(`.view${i + 1} .screen .path`, {
						stroke: color,
					})
				})		
				// hide question
				gsap.set(question, {
					opacity: 0,
					// x: '50vw'
				})
				// set fake view to last color in array
				gsap.set(`.view6 .screen .path`, {
					stroke: arr[arr.length - 1],
				})
				gsap.set(glow, {
						filter: 'url(#blur)'
					})
						gsap.set(s1, {
								opacity: 0.85,
								duration: 3
							},)
							gsap.set(s2, {
								opacity: 0.65,
								duration: 3
							})
							gsap.set(s3, {
								opacity: 0.45,
								duration: 3
							})
					},
			playQuestionScreen() {
				const tl = gsap.timeline()
				

				.add((() => this.spinScreens('60')), '<')
				tl.to(question, {
					opacity: 1,
					duration: 2,
					
				}, 2.25)
				// .to(question, {
				// 	x: 0,
				// 	duration: 2.75,
				// 	ease: 'sine.out',
				// }, '-=0.35')

				
			},
			setHud() {
				gsap.set(hud, {
					y: '100%',
					visibility: 'visible',
					z: 100
				})
			},
			setCategory() {
				colors.slice(0,4).forEach((color, i) =>  {
					gsap.to(`.circle-module .group.top${i + 1} path`, {
						fill: color,
						duration: 0.5,
						delay: 0.25,
					})
				}
				)},
			setCircle() {
				gsap.set(circleOuter, {
					perspective: 1000,
					transformStyle: 'preserve-3d',
					transformOrigin: '50% 50%',
				})
				gsap.set(circleInner, {
					rotate: 90,
					opacity: 0
				})
				gsap.set(circle, {
					rotateX: 45,
					scale: 1.75,
					opacity: 0.75,
				})
				this.setCircleColors()

			},
			setCircleColors() {
				colors.slice(0,4).forEach((_, i) =>  {
					gsap.set(`.circle-module .group.top${i + 1} path:not(.glow)`, {
						fill: colors[i]
					})
					gsap.set(`.circle-module .group.top${i + 1}.glow path`, {
						css: {
							filter: 'url(#blur2)'
						},
					})
				})
				gsap.set(`.circle-module .group.center path`, {
					fill: 'white'
				})
				gsap.set(`.circle-module .group.center.glow path`, {
					css: {
						filter: 'url(#blur2)'
					},
				})
			},
			setFlashes() {
				gsap.set(flashes, {
					opacity: 0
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
					// translate3d(-450px, 0, 0) rotateY(25deg)
				})
				gsap.set(card2, {})
				gsap.set(card3, {
					rotationY: -15,
					// translate3d(450px, 0, 0) rotateY(-25deg)
				})
				gsap.set(card, {
					rotationY: '+=300',
				})
			},
      		flashLights() {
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
			
			// ACTIONS
			fadeIn(val) {
				gsap.fromTo(`.${val}`, {
					opacity: 0
				}, {
					opacity: 1,
					delay: 1,
					duration: 1
				})
			},
			playCorrect(val, category, level, progress) {
				const tl = gsap.timeline()
					console.log(1)
					tl.to([val, val.nextElementSibling], {
						borderColor: right,
						duration: 0.25,
						repeat: 7,
						repeatDelay: 0.1,
						yoyo: true
					})

					.to(`.${category} .view${level} .screen${progress + 1} .path`, {
						stroke: right,
						duration: 0.25,
						repeat: 7,
						repeatDelay: 0.1,
						yoyo: true
					}, '<')

					// .add((() => this.dropScreens(category[category.length - 1], progress)))

					tl.to(`.${category} .view${level} .screen${progress + 1}`, {
						y: '80vh',
						rotateX: -4,
						ease: CustomEase.create('custom', bounce),
						duration: 1,
					})

					.to(`.${category} .view${level} .screen${progress + 2}`, {
						scale: 1,
						y: 0,
						z: 0,
						opacity: 0.85,
						duration: 0.5
					}, '-=0.25')
					.to(`.${category} .view${level} .screen${progress + 3}`, {
						scaleX: '-=0.075',
						y: -35,
						z: -5,
						opacity: 0.65,
						duration: 0.5
					}, '-=0.5')
				// if(progress === 2){
				// 	console.log(2)
				// 	tl.to([val, val.nextElementSibling], {
				// 		borderColor: right,
				// 		duration: 0.25,
				// 		repeat: 7,
				// 		repeatDelay: 0.1,
				// 		yoyo: true
				// 	})
				// 	.to(`.${category} ${v1s1} path`, {
				// 		stroke: right,
				// 		duration: 0.25,
				// 		repeat: 7,
				// 		repeatDelay: 0.1,
				// 		yoyo: true
				// 	}, '<')
				// 	.add((() => this.dropScreens(category[category.length - 1])))
				// }
				// if(progress === 3){
				// 	tl.to([val, val.nextElementSibling], {
				// 		borderColor: right,
				// 		duration: 0.25,
				// 		repeat: 7,
				// 		repeatDelay: 0.1,
				// 		yoyo: true
				// 	})
				// 	.to(`.${category} ${v1s1} path`, {
				// 		stroke: right,
				// 		duration: 0.25,
				// 		repeat: 7,
				// 		repeatDelay: 0.1,
				// 		yoyo: true
				// 	}, '<')
				// 	.add((() => this.dropScreens(category[category.length - 1])))
				// }

				// gsap.to(cat[cat.length - 1] === '1' && v1s1, {
				// 	y: '80vh',
				// 	rotateX: -4,
				// 	ease: CustomEase.create('custom', bounce),
				// 	duration: 1,
				// })
			},
			playIncorrect(val, cat) {
				gsap.to([val, val.nextElementSibling], {
					borderColor: wrong,
					duration: 0.25,
					repeat: 7,
					repeatDelay: 0.1,
					yoyo: true
				})
				gsap.to(`.${cat} ${v1s1} path`, {
					stroke: wrong,
					duration: 0.25,
					repeat: 7,
					repeatDelay: 0.1,
					yoyo: true
				})
			},
			hudOpen() {
				const tl = gsap.timeline()
				tl.to(hud, {
					y: 0,
					duration: 1,
					ease: 'back.out'
				})
			},
			hudClose() {
				const tl = gsap.timeline()
				tl.to(hud, {
					y: '100%',
					duration: 1
				})
			},
			hudToggle() {
				!toggleActive ? this.hudOpen() : this.hudClose()
				toggleActive = !toggleActive
			},
			dropScreens(val, i) {
				const tl = gsap.timeline({
					onComplete: () => this.handleFreeze(false)
				})
				let screen = 1
				if(val === '1') {
					if(screen === 1) {
						screen++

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
				} 
				else if(screen === 2) {
					screen++

					tl.to(v1s2, {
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
				}
				else{
					screen++

					tl.to(v1s1, {
						y: '80vh',
						rotateZ: -5,
						ease: CustomEase.create('custom', bounce),
						duration: 1,
					})

				}
			// .to(v1s2, {
			// 			y: '80vh',
			// 			rotateZ: 5,
			// 			ease: CustomEase.create('custom', bounce),
			// 			duration: 1,
			// 		}, '-=0.25')
			// .to(v1s2glow, {
			// 				filter: 'none'
			// 		}, '-=0.5')
			// 		.set(v1s2, {
			// 			opacity: 0
			// 		})
			// .to(v1s3, {
			// 			scale: 1,
			// 			y: 0,
			// 			z: 0,
			// 			duration: 0.5
			// 		})
			// .to(v1s3, {
			// 			y: '80vh',
			// 			rotateZ: -5,
			// 			ease: CustomEase.create('custom', bounce),
			// 			duration: 1,
			// 		}, '-=0.25')
			// .to(v1s3glow, {
			// 				filter: 'none'
			// 		}, '-=0.5')
			// 		.set(v1s3, {
			// 			opacity: 0
			// 		})
				}


        
			},
			spinScreens(val) {
				let obj = {'category-1': '60', 'category-2': '120', 'category-3': '180', 'category-4': '240'}
				const tl = gsap.timeline({
					onComplete: () => {this.handleFreeze(false)},
				})
				if(Number(val)) {
					tl.to(screen, {
						rotationY: `+=${val}`,
						duration: 3,
						ease: 'expo.out'
					})
				} else {
					tl.to(screen, {
						rotationY: `+=${obj[val]}`,
						duration: 1.5,
						ease: 'expo.out'
					})
				}
			},
			spinCircle(val) {
				const tl = gsap.timeline({
					onComplete: () => {this.handleFreeze(false)},
				})

				if(Number(val)) {
					tl.to(circleInner, {
						rotation: `+=${val}`,
						duration: 3,
						ease: 'expo.out'
					})
				} else {
					let obj = {'category-1': '360', 'category-2': '270', 'category-3': '180', 'category-4': '90'}
					tl.to(circleInner, {
						rotation: `${obj[val]}`,
						duration: 3,
						ease: 'expo.out'
					})
				}
			},
			screensIntro() {
				const tl = gsap.timeline({
					onComplete: () => {this.handleFreeze(false)},
				})
				tl.to(screen, {
					rotationY: '+=420',
					duration: 3,
					ease: 'sine.inOut'
				}).to(view, {
					duration: 1,
					ease: 'sine.inOut'
				}, '-=3').to(view, {
					duration: 1,
					ease: 'sine.inOut',
				}, '-=2').to(v1glow, {
					css: {
						filter: 'url(#blur)'
					},
					stagger: 0.25,
				}, '+=0.5').add(() => this.dropScreens(1)).to(screen, {
					rotationY: '+=60',
					duration: 1,
					ease: 'sine.inOut',
				}, '+=3').to(v2glow, {
					css: {
						filter: 'url(#blur)'
					},
					stagger: 0.25,
				}, '+=0.5')
			},

    // HANDLERS
      handleFreeze(val) {
        this.$store.commit('handleFreeze', val)
      },

    // EXAMPLE
      example() {
				const tl = gsap.timeline({
					repeat: -1,
					repeatDelay: 0.25,
					onComplete: () => {this.handleFreeze(false)},
				})
				tl.to(screen, {
					rotationY: '+=60',
					duration: 3,
					ease: 'expo.out',
				})
				tl.to(v2glow, {
					css: {
						filter: 'url(#blur)'
					},
					stagger: 0.25,
				}, '-=1')
				tl.to(v2s1, {
					y: '80vh',
					rotateX: -4,
					ease: CustomEase.create('custom', bounce),
					duration: 1,
				})
				tl.to(v2s1glow, {
					css: {
						filter: 'none'
					},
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
					css: {
						filter: 'none'
					},
				}, '-=0.5')
				tl.set(v2s3, {
					opacity: 0,
				})
			},
	},
}

// sideLights() {
// 	gsap.to('.light.center', {
// 		rotation: '225',
// 		duration: 4,
// 		ease: 'power2.out',
// 		transformOrigin: '50% 50%',
// 	})
// },

// .to(`${category} path`, {
// 	stagger: 0.5,
// 	fill: i => colors.slice(0,4)[i],
// }, 'open')
// .to(`${categoryGlow} path`, {
// 	stagger: 0.5,
// 	fill: i => colors.slice(0,4)[i],
// }, 'open')

// .to(circleInner, {
// 	rotate: '+=-90',
// 	opacity: 1,
// 	duration: 1,
// 	ease: 'sine.inOut',
// }, '-=1')

// .to(circleInner, {
// 	rotate: '+=-90',
// 	duration: 1.25,
// 	ease: 'sine.inOut',
// }, '-=4')
// .to(circleInner, {
// 	rotate: '+=-90',
// 	duration: 1.25,
// 	ease: 'sine.inOut',
// }, '-=2.25')
// .to(circleInner, {
// 	rotate: '+=-90',
// 	duration: 1.25,
// 	ease: 'sine.inOut',
// }, '-=0.5')
// .to(circleInner, {
// 	rotate: '+=-90',
// 	duration: 1.25,
// 	ease: 'sine.inOut',
// }, '+=0.5')