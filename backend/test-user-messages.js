const aiModel = require('./models/AIModel');

console.log('\n🔍 Testing User Messages\n');

const testCases = [
  'how are you',
  'tell me some works',
];

testCases.forEach((msg) => {
  const category = aiModel.predictCategory(msg);
  const response = aiModel.generateResponse(msg, 'User', 'test-user');
  
  console.log(`Message: "${msg}"`);
  console.log(`Category: ${category}`);
  console.log(`Response: "${response.substring(0, 100)}..."\n`);
});
