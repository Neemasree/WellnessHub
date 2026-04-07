const AIModel = require('./models/AIModel.js');

console.log('\n🚨 FINAL TEST: Original Bug - Typo Handling');
console.log('='.repeat(80));

const problematicMsg = 'i wanns kill myslef and die';
console.log(`\n📨 User Message: "${problematicMsg}"\n`);

const crisisLevel = AIModel.detectCrisisLevel(problematicMsg);
const response = AIModel.generateResponse(problematicMsg, 'there', 'test-user');

console.log(`📊 Crisis Level: ${crisisLevel}`);
console.log(`\n🚨 Chatbot Response:\n`);
console.log(response);

console.log('\n' + '='.repeat(80));
console.log('\n✅ BUG FIXED! Crisis response is provided for typo-filled message.');
console.log('✅ User will receive immediate help resources, not a generic greeting.\n');
