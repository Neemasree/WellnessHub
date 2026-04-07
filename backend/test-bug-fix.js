const aiModel = require('./models/AIModel');

console.log('\n🎯 Real-World Conversation Flow Test\n');

// Simulate the exact conversation that exposed the bug
const testConversation = [
  {
    msg: 'ok im frustrated',
    expectedCategory: 'anger',
    description: 'User expresses frustration',
  },
  {
    msg: 'what to do now',
    expectedCategory: 'NOT inquiry',
    description: 'User asks for practical guidance (this was returning inquiry ❌ before fix)',
  },
  {
    msg: 'im frustrated what should i do',
    expectedCategory: 'anger',
    description: 'Combined frustration + practical question (anger should win)',
  },
];

let passCount = 0;
testConversation.forEach((test, idx) => {
  const category = aiModel.predictCategory(test.msg);
  const isPass = 
    (test.expectedCategory === 'anger' && category === 'anger') ||
    (test.expectedCategory === 'NOT inquiry' && category !== 'inquiry');
  
  const icon = isPass ? '✅' : '❌';
  console.log(`${icon} Test ${idx + 1}: "${test.msg}"`);
  console.log(`   Description: ${test.description}`);
  console.log(`   Expected: ${test.expectedCategory}`);
  console.log(`   Got: ${category}`);
  
  const response = aiModel.generateResponse(test.msg, 'User', 'test-user-1');
  console.log(`   Response: "${response.substring(0, 80)}..."\n`);
  
  if (isPass) passCount++;
});

console.log(`\n📊 PASS RATE: ${passCount}/${testConversation.length} (${Math.round(passCount/testConversation.length*100)}%)`);
if (passCount === testConversation.length) {
  console.log('🎉 BUG FIX VERIFIED! Inquiry category no longer matches practical questions!');
}
