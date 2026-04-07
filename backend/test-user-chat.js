const aiModel = require('./models/AIModel');

console.log('\n✨ Testing User Messages from Chat\n');

const testCases = [
  { msg: 'Help me calm down right now', expected: 'fear' },
  { msg: 'how are you', expected: 'inquiry' },
  { msg: 'tell me some works', expected: 'NOT greeting/sadness' },
];

testCases.forEach((test) => {
  const category = aiModel.predictCategory(test.msg);
  const response = aiModel.generateResponse(test.msg, 'User', 'test-user');
  
  const isCorrect = (test.expected === 'fear' && category === 'fear') ||
                    (test.expected === 'inquiry' && category === 'inquiry') ||
                    (test.expected === 'NOT greeting/sadness' && category !== 'greeting' && category !== 'sadness');
  
  const icon = isCorrect ? '✅' : '❌';
  
  console.log(`${icon} "${test.msg}"`);
  console.log(`   Category: ${category} (expected: ${test.expected})`);
  console.log(`   Response: "${response.substring(0, 90)}..."\n`);
});
