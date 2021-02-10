export default {
    async selectRandomCard({ commit }, payload) {
        const newState = 'computer'
        const cardId = payload.id
        await commit('setCardStateById', { cardId, newState })
    }
}