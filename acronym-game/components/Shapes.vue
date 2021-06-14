<template>
    <ul class="game-bg-shapes">
        <li
            v-for="first in 4"
            :key="first"
            ref="first"
            :class="currentShape"
            class="active first"
        ></li>
        <li
            v-for="last in 12"
            :key="last + 4"
            ref="last"
            :class="[{ active: shapesActive }, currentShape]"
            class="last"
        ></li>
    </ul>
</template>

<script>
export default {
    props: {
        shapesActive: Boolean,
    },
    data() {
        return {
            currentShape: 'sqaure',
            shapes: [
                'square',
                'hexagon',
                'triangle',
                'circle',
                'pentagon',
                'star',
                'parallelogram',
                'diamond',
                'polygon',
                'right-angle',
            ],
        }
    },
    mounted() {
        this.handleShapes()
    },
    methods: {
        handleShapes() {
            let index = 1
            const allFirstShapes = this.$refs.first
            const allActiveShapes = this.$el.querySelectorAll(
                '.game-bg-shapes li.active'
            )
            // on animation end
            allActiveShapes[allActiveShapes.length - 1].onanimationend = () => {
                this.$parent.shapesActive = false
                // reset active
                allFirstShapes.forEach((shape) => {
                    shape.classList.remove('active')
                })
                setTimeout(() => {
                    allFirstShapes.forEach((shape) => {
                        shape.classList.add('active')
                    })
                    // change current shape
                    this.currentShape =
                        this.shapes[index++ % this.shapes.length]
                }, 10)
            }
        },
    },
}
</script>
<style>
.game-bg-shapes li.last.active {
    animation-play-state: running;
    animation-iteration-count: 1;
}
</style>
