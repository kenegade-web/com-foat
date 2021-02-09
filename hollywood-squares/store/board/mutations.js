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

        // if your object keys can be different from id you can do this
        //console.log(possibleCards[result].name);

        // state.bonusCard.randomQuestionId =
        //     possibleQuestions[Math.floor(Math.random() * possibleQuestions.length)]
        // state.bonusCard.randomSenarioId = Math.floor(Math.random() * 2) + 1
        // const answerArray = ['correct', 'incorrect']
        // state.bonusCard.answerType =
        //     answerArray[Math.floor(Math.random() * answerArray.length)]
    },
}