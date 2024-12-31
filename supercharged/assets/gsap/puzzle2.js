import gsap from 'gsap'
import Draggable from 'gsap/Draggable'
import InertiaPlugin from 'gsap/InertiaPlugin'
gsap.registerPlugin(Draggable, InertiaPlugin)
import { mapState } from 'vuex'

const landscape = window.matchMedia('only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)')
const portrait = window.matchMedia('only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)')
const shortLandscape = window.matchMedia('(max-height: 700px) and (orientation: landscape)')
const isLandscape = landscape.matches
const isPortrait = portrait.matches
const isShortLandscape = shortLandscape.matches

export const puzzle2 = {
    mounted() {
        isLandscape && console.log('isLandscape')
        isPortrait && console.log('isPortrait')
        isShortLandscape && console.log('isShortLandscape')
        this.setPuzzle()
        this.$nextTick(() => {
            gsap.set('.puzzlePiece', { rotation: -180, scale: 0, opacity: 0 })
            gsap.set('.modal', { scale: 0 })
            this.revealPuzzle()
        })
        
    },
    computed: {
        ...mapState(['question', 'correct', 'incorrect', 'end', 'target', 'engageAI', 'puzzle7']),
    },
    watch: {
        engageAI(val) {
            if (val) {
                this.organizePieces()
            }
        }
    },
    methods: {
        revealPuzzle() {
            let pieces = document.querySelectorAll('.puzzlePiece')
            this.$nextTick(() => {
                pieces.forEach(piece => {
                    let startPos = this.puzzle7[piece.id].start
                    gsap.to(piece, { scale: 1, x: startPos.x, y: (startPos.y - this.target.top), opacity: 1, delay: .05, rotation: 0, duration: 1, ease: "back.out", transformOrigin: "center center" })
                })
                this.$store.dispatch('startCounter')
                this.$store.commit('setPause')
            })
        },
        organizePieces() {
            let extraPieces = document.querySelectorAll('.puzzlePiece.extra')
            gsap.to('.extra', { scale: 0, duration: 1, stagger: .05, delay: .05, ease: "back.in", transformOrigin: "center center" })
            let targetBox = document.querySelector('.targetBox').getBoundingClientRect()
            setTimeout(() => {
                let pieces = document.querySelectorAll('.real')
                pieces.forEach((piece, index) => {
                    let xPos = 100 + (index * 200)
                    gsap.to(piece, { x: xPos, y: this.target.top/2,  delay: .05, duration: 1, ease: "back.out", transformOrigin: "center center" })
                })
            }, 2000);
        },
        setPuzzle() {
            let bounds = document.getElementById('puzzleContainer')
            Draggable.create(".puzzlePiece", {
                type: "x, y",
                bounds: bounds,
                inertia: true,
                onRelease: function () {
                    checkPiecePlacement(this.target)
                },
            })
            let checkPiecePlacement = (piece)=>{
                let puzzlePiece = piece
                let puzzlePiecePosition = puzzlePiece.getBoundingClientRect()
                let pieceInfo = {
                    id: puzzlePiece.id,
                    pieceLeft: puzzlePiecePosition.left,
                    pieceTop: puzzlePiecePosition.top
                }
                this.$store.commit('checkPiece', pieceInfo)
                // console.table(['pieceId:'+ puzzlePiece.id, 'pieceLeft: ' + puzzlePiecePosition.left, 'pieceTop: ' + Math.floor(puzzlePiecePosition.top), 'targetLeft: ' + this.target.left, 'targetTop: ' + Math.floor(this.target.top)])
            }
        },
       
    }

}