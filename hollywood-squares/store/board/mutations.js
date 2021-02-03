export default {
  setCards(state, newState) {
    state.cards = newState
  },

  setCardState(state, { card, newState }) {
    const selectedCard = state.cards.find(
      (boardCard) => boardCard.id === card.id
    )

    selectedCard.state = newState
  },

  setCardStateById(state, { cardId, newState }) {
    const selectedCard = state.cards.find(
      (boardCard) => boardCard.id === cardId
    )

    selectedCard.state = newState
  },
}
