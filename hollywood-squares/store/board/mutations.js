export default {
    setBoardState(state, newState) {
        state.boardState[
            state.selectedCardPosition[0]
        ][state.selectedCardPosition[1]] = newState.newState
    },
    setCards(state, newState) {
        state.cards = newState
    },
    setCardState(state, { card, newState }) {
        const selectedCard = state.cards.find(
            (boardCard) => boardCard.id === card.id
        )

        selectedCard.state = newState
    },

    setSelectedCardPosition(state, payload) {
        const positionY = payload < 3 ? 0 : (payload < 6 ? 1 : 2)
        const positionX = payload == 0 || payload == 3 || payload == 6 ? 0 :
            payload == 1 || payload == 4 || payload == 7 ? 1 :
            2
        state.selectedCardPosition = [positionY, positionX]
    },

    setCardStateById(state, { cardId, newState }) {
        const selectedCard = state.cards.find(
            (boardCard) => boardCard.id === cardId
        )
        selectedCard.state = newState
    },

    setBonusQuestion(state) {
        state.selectedBonusQuestion =
            state.bonusQuestions[Math.floor(Math.random() * state.bonusQuestions.length)]
        const bonusCardPool = state.bonusCards;
        const possibleResponses = []

        for (let i = 0; i < bonusCardPool.length; i++) {
            if (bonusCardPool[i].questionId == state.selectedBonusQuestion.id) {
                possibleResponses.push(bonusCardPool[i])
            }
        }
        for (let i = possibleResponses.length - 1; i > 0; i--) {
            const j = Math.round(Math.random() * (i + 1))
            const temp = possibleResponses[i]
            possibleResponses[i] = possibleResponses[j]
            possibleResponses[j] = temp
        }
        state.selectedBonusCard = possibleResponses[0]
    },
}