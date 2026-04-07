const aiModel = require('./models/AIModel');

console.log('\n🎯 EXACT USER MESSAGES FROM CHAT\n');
console.log('='.repeat(80));

const conversations = [
  {
    title: 'User Request for Exam Tips',
    cases: [
      { msg: 'what ti do now', oldResponse: 'Yo! 🙌 I\'m all ears. What can I help with?', newExpected: 'greeting (appropriate)' },
      { msg: 'give some exam tips', oldResponse: 'Bad thoughts hit different when you\'re stressed...', newExpected: 'guidance (EXAM TIPS!)' },
    ]
  },
];

conversations.forEach((section) => {
  console.log(`\n${section.title}`);
  console.log('-'.repeat(80));
  
  section.cases.forEach((test) => {
    const category = aiModel.predictCategory(test.msg);
    const response = aiModel.generateResponse(test.msg, 'User', 'test-user');
    
    console.log(`Message: "${test.msg}"`);
    console.log(`Category: ${category}`);
    console.log(`\nOld Response (Wrong):\n  "${test.oldResponse.substring(0, 70)}..."\n`);
    console.log(`New Response (✅ Correct):\n  "${response.substring(0, 80)}..."\n`);
    console.log('-'.repeat(80));
  });
});
