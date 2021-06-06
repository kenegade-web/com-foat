<template>
    <span class="col-span-4">
        <span class="option-1"
            ><button
                class="btn"
                :data-option="json[acronym].option1"
                @click="$parent.handleClick"
                v-text="json[acronym].option1"
            ></button
        ></span>
        <span class="option-2"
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
}
</script>

<style>
.option-1,
.option-2 {
    display: flex;
    justify-content: center;
    align-items: flex-end;
    height: 120px;
}
</style>
