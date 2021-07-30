export default {
    GA_DATAPUSH(state, payload) {
        state.gaData.acro_category = payload.category
        state.gaData.acronym = payload.acronym
        state.gaData.value = payload.value
        window.dataLayer.push(state.gaData)
    },
}