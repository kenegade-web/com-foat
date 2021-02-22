export default {
    setMoveCount(state) {
        state.moveCount++
    },
    setAnswerState(state, newState) {
        state.answerState = newState
    },
    setGameState(state, newState) {
        state.gameState = newState
    },
    setScore(state, newState) {
        state.score = newState
    },
    setBonus(state, payload) {
        state.gameText.wager = payload
    },
    setWager(state, newState) {
        state.wager = newState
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
        state.resultHeader = state.gameState === 'wager' ? state.responses.bonusHeaders[answerEval] : state.responses.headers[answerEval]
        const resultResponses = state.responses[answerEval]
        state.responseText = state.gameState === 'wager' ? "" : resultResponses[Math.floor(Math.random() * resultResponses.length)].text
    },
    setState(state, newState) {
        state.currentState = newState
    },
    showBonusPrep(state, payload) {
        state.showBonusPrep = payload
    },
    setWinner(state, payload) {
        state.winner = payload == 'correct' ? 'X' :
            payload == 'incorrect' ? 'O' : 'TIE'
        state.gameState = state.winner + 'winner'
    },
    resetAll(state) {
        state.score = 150
        state.wager = 0
        state.winner = ''
        state.gameState = 'choose'
        state.moveCount = 0
    }
}