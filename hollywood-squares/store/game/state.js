export default () => ({
    currentState: 'loading',
    score: 0,
    sidebarText: "this is sidebar text",
    selectedCard: {
        card: null,
        randomQuestionId: null,
        randomSenarioId: null,
        answerType: null,
    },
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
            statement: 'True or False? XOE looks similar to what our customers would see online during their online shopping experience.  ',
        },
        {
            id: '9',
            statement: 'True or False? XOE works independently from other tools, so you still must reach out to various teams to clarify information.',
        },
    ],
    responses: {
        correct: [
            { "text": "X gets the square!" },
            { "text": "eXcellent answer!" },
            { "text": "You eXcell at this!" },
            { "text": "X marks the spot!" },
            { "text": "Get eXcited – you’re right!" },
            { "text": "Yes! You are an eXpert!" },
            { "text": "eXactly! You’re right!" },
            { "text": "eXactamunodo!" },
            { "text": "eXcelsior! You got it!" }
        ],
        incorrect: [
            { "text": "Incorrect. O gets the square." },
            { "text": "X doesn’t mark the spot." },
            { "text": "Not eXactly right!" },
            { "text": "Sorry. Show that answer the eXit." },
            { "text": "No. eXamine that answer again." },
            { "text": "“O” no! That wasn’t right." },
            { "text": "“O” no! Better luck next time." },
            { "text": "Sorry. Too bad you can’t “X” out that answer." },
            { "text": "We give that answer an “N” “O”." }
        ]
    }
})