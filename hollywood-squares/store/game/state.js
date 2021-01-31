export default () => ({
  currentState: 'loading',
  score: 100,
  selectedCard: {
    card: null,
    randomQuestionId: null,
    randomSenarioId: null,
    answerType: null,
  },
  questions: [
    {
      id: '1',
      statement: 'How many people are actively using XOE to place orders?',
    },
    {
      id: '2',
      statement:
        'True or False? XOE is a basic tool, and once it is launched no more changes will be made to it.',
    },
    {
      id: '3',
      statement:
        'Fill in the blank: XOE’s purpose is to drive digital transformation, enhance the customer experience, and WHAT?',
    },
    {
      id: '4',
      statement: 'Does XOE have the capability to provide built-in tips?',
    },
    {
      id: '5',
      statement:
        'True or False? Scheduling an order in XOE is the same as scheduling an order in CSG.',
    },
    {
      id: '6',
      statement:
        'True or False? The improved scheduling in XOE only helps our salespeople.',
    },
    {
      id: '7',
      statement:
        'True or False? Because XOE is such an incredible and dynamic tool, the training for it understandably takes longer than training for CSG.',
    },
    {
      id: '8',
      statement:
        'True or False? XOE looks similar to what our customers would see online during their online shopping experience.  ',
    },
    {
      id: '9',
      statement:
        'True or False? XOE works independently from other tools, so you still must reach out to various teams to clarify information.',
    },
  ],
})
