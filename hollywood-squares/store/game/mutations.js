export default {
    setState(state, newState) {
        state.currentState = newState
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
    setSidebarText(state, answerEval) {
        // console.log('responses are:' + responses)
        const answerBool = answerEval == 'correct' ? answerEval : 'incorrect'
        const responses = state.responses[answerBool]
        state.sidebarText = responses[Math.floor(Math.random() * responses.length)].text
        console.log('sidebarText is:' + state.sidebarText)
    }
}