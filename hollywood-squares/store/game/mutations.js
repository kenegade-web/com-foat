export default {
    setGameState(state, newState) {
        state.gameState = newState
    },
    setScore(state, newState) {
        state.score = newState
    },
    setSelectedCard(state, newState) {
        state.selectedCard.card = newState

        const possibleQuestions = Object.keys(state.selectedCard.card.responses)
        state.selectedCard.randomQuestionId =
            possibleQuestions[Math.floor(Math.random() * possibleQuestions.length)]
        state.selectedCard.randomSenarioId = Math.floor(Math.random() * 2) + 1
        const answerArray = ['correct', 'incorrect']
        state.selectedCard.answerType =
            answerArray[Math.floor(Math.random() * answerArray.length)]
    },
    setResponseText(state, payload) {
        const answerEval = payload.newState == 'correct' ? 'correct' : 'incorrect'
        state.resultHeader = state.responses.headers[answerEval]
        const resultResponses = state.responses[answerEval]
        state.responseText = resultResponses[Math.floor(Math.random() * resultResponses.length)].text
    },
    setState(state, newState) {
        state.currentState = newState
    },
}