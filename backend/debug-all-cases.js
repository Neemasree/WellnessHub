const aiModel = require('./models/AIModel');

console.log('\n🤖 Testing Classification After Inquiry Fix\n');

const testCases = [
  { msg: 'what to do now', expected: 'NOT inquiry (practical question)' },
  { msg: 'how are you', expected: 'inquiry (meta-question)' },
  { msg: 'what are you', expected: 'inquiry (meta-question)' },
  { msg: 'im frustrated', expected: 'anger (emotion)' },
  { msg: 'im so sad', expected: 'sadness (emotion)' },
  { msg: 'im happy', expected: 'joy (emotion)' },
  { msg: 'hi', expected: 'greeting' },
  { msg: 'im frustrated what should i do', expected: 'anger (should be anger, not inquiry)' },
];

testCases.forEach((test, idx) => {
  const category = aiModel.predictCategory(test.msg);
  const icon = category === 'inquiry' && test.expected.includes('NOT inquiry') ? '❌' : '✅';
  console.log(`${icon} "${test.msg}"`);
  console.log(`   Category: ${category}`);
  console.log(`   Expected: ${test.expected}\n`);
});
