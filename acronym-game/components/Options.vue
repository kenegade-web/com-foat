<template>
    <span class="col-span-4 grid">
        <span class="option" :style="{ order: order[0] }"
            ><button
                class="btn"
                :data-option="json[acronym].option1"
                @click="$parent.handleClick"
                v-text="json[acronym].option1"
            ></button
        ></span>
        <span class="option" :style="{ order: order[1] }"
            ><button
                class="btn"
                :data-option="json[acronym].option2"
                @click="$parent.handleClick"
                v-text="json[acronym].option2"
            ></button
        ></span>
    </span>
</template>

<script>
export default {
    props: {
        acronym: {
            type: String,
            default: 'A001',
        },
        json: {
            type: Object,
            default() {
                return {}
            },
        },
    },
    data() {
        return {
            order: Array,
        }
    },
    beforeUpdate() {
        this.switchOrder()
    },
    methods: {
        switchOrder() {
            // shuffle array / style bind order
            this.order = [1, 2].sort(() => Math.random() - 0.5)
        },
    },
}
</script>

<style lang="scss">
.option {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100px;
    margin-bottom: 5px;
    button.btn {
        border-radius: 50px;
    }
}
</style>
