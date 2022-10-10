        // // moveSpace(1, 0, 0)

        num.forEach((n,i) => moveSpace(spaces[`s${n}`], i === 15 ? 's15' : spaces[`s${n + 1}`], i))
            // console.log(motionPath)
            console.log(motionPath.getLength('#motion-path'))
            console.log(`GSAP V${gsap.version}`)
            // gsap.to('#Q1,#C1', {fill: 'red', strokeWidth: '3px', stroke: 'red' })
            gsap.from(['#D1,#D2,#D3,#D4,#D5,#D6'], {scale: 0, transformOrigin: '50%', stagger: 0.15})

        // gsap.to("#device", {
        //     duration: 2,
        //     ease: "power1.inOut",
        //     delay: 1,
        //     motionPath:{
        //       path: "#motion-path",
        //       align: "#motion-path",
        //       autoRotate: false,
        //       alignOrigin: [0, 0.8],
        //       start: 1,
        //       end: 0.5080,
        //     }
        //   })
        //   this.playExample()