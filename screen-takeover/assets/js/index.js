import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'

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

// top

const top = '.top'

const topGlow = '.group.glow .path'

const bounce =
  'M0,0 C0.14,0 0.201,0.436 0.224,0.561 0.26,0.76 0.272,0.93 0.272,1 0.316,0.922 0.362,0.823 0.416,0.772 0.506,0.684 0.577,0.751 0.59,0.76 0.666,0.81 0.719,0.981 0.726,0.998 0.788,0.914 0.872,0.934 0.894,0.946 0.944,0.972 1,1.1 1,1.1'

// select

// meter

export const animations = {
  mounted() {
    this.setScreens()
    this.setTop()
  },
  methods: {
    setTop() {
      gsap.set(top, {
        perspective: 1000,
        transformStyle: 'preserve-3d',
        transformOrigin: '50% 50%',
        rotateX: 75,
        scale: 1.75,
      })
      gsap.to(topGlow, {
        css: { filter: 'url(#blur)' },
        stagger: 0.25,
        ease: 'sine.inOut',
      })
    },
    setScreens() {
      gsap.set(view, {
        perspective: 1000,
        transformStyle: 'preserve-3d',
        rotateX: -15,
      })

      gsap.set(screen, {
        transformOrigin: '50% 100% 1050',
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
    screensExample() {
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.25,
        onComplete: () => {
          this.$store.commit('handleFreeze', false)
        },
      })

      tl.to(screen, {
        rotationY: '+=60',
        duration: 3,
        ease: 'expo.out',
      })

      tl.to(
        v2glow,
        {
          css: { filter: 'url(#blur)' },
          stagger: 0.25,
        },
        '-=1'
      )

      tl.to(v2s1, {
        y: '80vh',
        rotateX: -4,
        ease: CustomEase.create('custom', bounce),
        duration: 1,
      })

      tl.to(
        v2s1glow,
        {
          css: { filter: 'none' },
          opacity: 0,
        },
        '-=0.5'
      )

      tl.set(v2s1, {
        opacity: 0,
      })

      tl.to(
        v2s2,
        {
          scale: 1,
          y: 0,
          z: 0,
          duration: 1,
        },
        '-=0.5'
      )

      tl.to(
        v2s3,
        {
          scaleX: '-=0.075',
          y: -35,
          z: -5,
          duration: 1,
        },
        '-=1'
      )

      tl.to(
        v2s2,
        {
          y: '80vh',
          rotateZ: 5,
          ease: CustomEase.create('custom', bounce),
          duration: 1,
        },
        '-=0.25'
      )

      tl.to(
        v2s2glow,
        {
          css: { filter: 'none' },
        },
        '-=0.5'
      )

      tl.set(v2s2, {
        opacity: 0,
      })

      tl.to(
        v2s3,
        {
          scale: 1,
          y: 0,
          z: 0,
          duration: 1,
        },
        '-=0.5'
      )

      tl.to(
        v2s3,
        {
          y: '80vh',
          rotateZ: -5,
          ease: CustomEase.create('custom', bounce),
          duration: 1,
        },
        '-=0.25'
      )

      tl.to(
        v2s3glow,
        {
          css: { filter: 'none' },
        },
        '-=0.5'
      )

      tl.set(v2s3, {
        opacity: 0,
      })
    },
    screensDrop(val) {
      const tl = gsap.timeline({
        onComplete: () => this.$store.commit('handleFreeze', false),
      })
      tl.to(val === 1 && v1s1, {
        y: '80vh',
        rotateX: -4,
        ease: CustomEase.create('custom', bounce),
        duration: 1,
      })

        .to(
          val === 1 && v1s1glow,
          {
            css: { filter: 'none' },
            opacity: 0,
          },
          '-=0.5'
        )

        .set(val === 1 && v1s1, {
          opacity: 0,
        })

        .to(
          val === 1 && v1s2,
          {
            scale: 1,
            y: 0,
            z: 0,
            duration: 1,
          },
          '-=0.5'
        )

        .to(
          val === 1 && v1s3,
          {
            scaleX: '-=0.075',
            y: -35,
            z: -5,
            duration: 1,
          },
          '-=1'
        )

        .to(
          val === 1 && v1s2,
          {
            y: '80vh',
            rotateZ: 5,
            ease: CustomEase.create('custom', bounce),
            duration: 1,
          },
          '-=0.25'
        )

        .to(
          val === 1 && v1s2glow,
          {
            css: { filter: 'none' },
          },
          '-=0.5'
        )

        .set(val === 1 && v1s2, {
          opacity: 0,
        })

        .to(
          val === 1 && v1s3,
          {
            scale: 1,
            y: 0,
            z: 0,
            duration: 1,
          },
          '-=0.5'
        )

        .to(
          val === 1 && v1s3,
          {
            y: '80vh',
            rotateZ: -5,
            ease: CustomEase.create('custom', bounce),
            duration: 1,
          },
          '-=0.25'
        )

        .to(
          val === 1 && v1s3glow,
          {
            css: { filter: 'none' },
          },
          '-=0.5'
        )

        .set(val === 1 && v1s3, {
          opacity: 0,
        })
    },

    screensLeft() {
      const tl = gsap.timeline({
        onComplete: () => {
          this.$store.commit('handleFreeze', false)
        },
      })

      tl.to(screen, {
        rotationY: '+=60',
        duration: 3,
        ease: 'expo.out',
      })
    },
    screensIntro() {
      const tl = gsap.timeline({
        onComplete: () => {
          this.$store.commit('handleFreeze', false)
        },
      })

      tl.to(screen, {
        rotationY: '+=420',
        duration: 3,
        ease: 'sine.inOut',
      })
        .to(
          view,
          {
            scale: 0.75,
            duration: 1,
            ease: 'sine.inOut',
          },
          '-=3'
        )
        .to(
          view,
          {
            scale: 1,
            duration: 1,
            ease: 'sine.inOut',
          },
          '-=2'
        )
        .to(
          v1glow,
          {
            css: { filter: 'url(#blur)' },
            stagger: 0.25,
          },
          '+=0.5'
        )
        .add(() => this.screensDrop(1))

        .to(
          screen,
          {
            rotationY: '+=60',
            duration: 1,
            ease: 'sine.inOut',
          },
          '+=3'
        )
        .to(
          v2glow,
          {
            css: { filter: 'url(#blur)' },
            stagger: 0.25,
          },
          '+=0.5'
        )
    },
  },
}
