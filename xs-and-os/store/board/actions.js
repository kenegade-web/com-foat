export default {
    async selectRandomCard({ commit }, payload) {
        const newState = 'incorrect'
        const cardId = payload.id
        await commit('setCardStateById', { cardId, newState })
    }
}