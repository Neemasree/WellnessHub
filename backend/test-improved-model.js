const AIModel = require('./models/AIModel');

const testCases = [
  'fuck off',
  'bro',
  'hwy',
  'poda',
  'I have an exam tomorrow',
  'I am feeling anxious',
  'fuck',
  'Everything feels overwhelming',
  'bro',   // Second time - should get different response from casual
  'bro',   // Third time - should get different response
  'Hi there',
  'Help me study I feel low'
];

console.log('\n✅ TESTING ENHANCED AI MODEL - Profanity, Casual, & Response Variation\n');
console.log('='.repeat(80));

testCases.forEach((msg, idx) => {
  const response = AIModel.generateResponse(msg, 'Sabithra', 'user123');
  const category = AIModel.predictCategory(msg);
  console.log(`\n[${idx + 1}] User: "${msg}"`);
  console.log(`    Category: [${category}]`);
  console.log(`    Response: ${response.substring(0, 120)}${response.length > 120 ? '...' : ''}`);
});

console.log('\n' + '='.repeat(80));
console.log('\n✅ Model Info:');
console.log(AIModel.getModelInfo());
