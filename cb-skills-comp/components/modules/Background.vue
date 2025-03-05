<template lang="pug">
.background-module
    .bg-transition
        img(src='~static/CB_Horizontal_TagLineTagline_White.svg')
    .bg-main
    //- .bg-main(v-if='view === "intro" || view === "video" || view === "form" || view === "golf"')
    //- .bg-game(v-else :class='`${view}-${gamePart}`')

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
	computed: { ...mapGetters({ data: 'introData' }), ...mapState(['view', 'gamePart']) },
	data() {
		return {
			player: Object,
		}
	},
	mounted() {
		// this.preloadImages(['football-stadium.jpg', 'football-field.svg', 'archery-field-alt.jpg', 'archery-bg.svg', 'basketball-bg.png'])
	},
	methods: {
		preloadImages(val) {
			let dir = process.env.NODE_ENV === 'production' ? '/quest-for-gold/game/' : '/'
			let imgs = []
			val.forEach((img) => (imgs = [...imgs, `${dir}${img}`]))
			imgs.forEach((path) => (new Image().src = path))
		},
	},
}
</script>

<style lang="sass" scoped>
.background-module
    position: absolute
    width: 100%
    height: 100%
    z-index: 0
    & > *
        position: absolute
        width: 100%
        height: 100%
        background-size: cover
        background-position: 50% 80%
    .bg-transition
        @include flex-center-absolute
        z-index: 1000000
        opacity: 0
        background-image: url(~static/cb_radial_gradient.svg)
        img
            width: 50%
            height: auto
            object-fit: contain
    .bg-main
        background-image: url(~static/bg-temp-noflag.jpg)
    
    .video
        opacity: 0
        position: absolute
        width: 100%
        top: -10px
        // bottom: 50px
        z-index: 2
        container-type: inline-size


@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .background-module
        .bg-game
            // background-size: 250%
            background-repeat: no-repeat
            background-position: 50% 0
            background-color: #00070d
</style>
<style lang="sass">
.background-module
    .video
        iframe
            width: 100cqw !important
            height: 56.25cqw !important
            min-height: 100cqh
            min-width: 177.77cqh
            position: absolute !important
            top: 50% !important
            left: 50% !important
            transform: translate(-50%, -50%)
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .background-module
        .video
            iframe
                top: 47% !important
</style>
