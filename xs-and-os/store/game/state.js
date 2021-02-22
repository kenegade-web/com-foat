export default () => ({
    currentState: 'loading',
    gameState: 'intro',
    moveCount: 0,
    score: 150,
    wager: 0,
    gameText: {
        intro: '<strong class="font-bold text-1xl"> X’ s & O’ s is easy to play and you can earn up to 300 miles! <br/> <br/> </strong> Just like the iconic NBC show <i>Hollywood Squares</i>, select a square and you’ll be given a question and a video answer from one of our experts. Just choose whether you AGREE or DISAGREE with the leader’s response. Answer correctly and X gets the square! But answer incorrectly, and O gets the square.',
        instructions: '<strong class="font-bold text-1xl"> How to Win <br/> <br/> </strong>Each player starts with 150 miles, but you lose 25 miles for each wrong answer. <strong>Get 3 X’s in a row across, up/down or diagonally to win 75 miles, plus a bonus question to earn even more!</strong> But if you get 3 O’s first … well, that’s what second chances are for.',
        choose: 'It\'s your turn.<br/>Pick a square!',
        computer: 'Circle is taking<br>their turn.',
        gameWin: 'Play again to test your knowledge with new and different questions about XOE. Are you up for the eXperience?',
        gameLoss: 'Remember, you can earn up to 300 miles! So let’s take another shot and prove just how much of an XOE eXpert you can be. And don’t forget, the questions change with every game.',
        wager: '',
        Xwinner: 'X is the Winner!',
        Owinner: 'Circle Takes the Game',
        TIEwinner: 'It\'s a Tie'
    },
    responseText: 'This is the response text',
    answerState: '',
    eyebrowText: {
        intro: 'INTRODUCTION',
        instructions: 'INSTRUCTIONS',
        question: 'QUESTION',
        choose: 'YOUR CHOICE',
        computer: 'OPPONENT\'S TURN',
        wager: 'BONUS QUESTION'
    },
    resultHeader: '',
    selectedCard: {
        card: null,
        randomQuestionId: null,
        randomSenarioId: null,
        answerType: null,
    },
    showBonusPrep: false,
    questions: [{
            id: '1',
            statement: 'How many people are actively using XOE to place orders?',
        },
        {
            id: '2',
            statement: 'True or False? XOE is a basic tool, and once it is launched no more changes will be made to it.',
        },
        {
            id: '3',
            statement: 'Fill in the blank: XOE’s purpose is to drive digital transformation, enhance the customer experience, and WHAT?',
        },
        {
            id: '4',
            statement: 'Does XOE have the capability to provide built-in tips?',
        },
        {
            id: '5',
            statement: 'True or False? Scheduling an order in XOE is the same as scheduling an order in CSG.',
        },
        {
            id: '6',
            statement: 'True or False? The improved scheduling in XOE only helps our salespeople.',
        },
        {
            id: '7',
            statement: 'True or False? Because XOE is such an incredible and dynamic tool, the training for it understandably takes longer than training for CSG.',
        },
        {
            id: '8',
            statement: 'True or False? XOE looks similar to what our customers would see during their online shopping experience.  ',
        },
        {
            id: '9',
            statement: 'True or False? XOE works independently from other tools, so you still must reach out to various teams to clarify information.',
        },
    ],
    responses: {
        headers: {
            correct: "X GETS THE SQUARE",
            incorrect: "O GETS THE SQUARE",
        },
        bonusHeaders: {
            correct: "YOU GOT THE BONUS!",
            incorrect: "SORRY, NO BONUS FOR YOU.",
        },
        correct: [
            { text: 'X gets the square!' },
            { text: 'eXcellent answer!' },
            { text: 'You eXcel at this!' },
            { text: 'X marks the spot!' },
            { text: 'Get eXcited – you’re right!' },
            { text: 'Yes! You are an eXpert!' },
            { text: 'eXactly! You’re right!' },
            { text: 'eXactamunodo!' },
            { text: 'eXcelsior! You got it!' },
        ],
        incorrect: [
            { text: 'X doesn’t mark the spot.' },
            { text: 'Not eXactly right!' },
            { text: 'Sorry. Show that answer the eXit.' },
            { text: 'No. eXamine that answer again.' },
            { text: '“O” no! That wasn’t right.' },
            { text: '“O” no! Better luck next time.' },
            { text: 'Sorry. Too bad you can’t “X” out that answer.' },
            { text: 'We give that answer an “N” “O”.' },
        ],
    },
    winner: ''
})