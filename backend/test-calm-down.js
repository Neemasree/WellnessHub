const aiModel = require('./models/AIModel');

console.log('\n🔍 Testing "Help me calm down right now"\n');

const msg = 'Help me calm down right now';
const category = aiModel.predictCategory(msg);
const response = aiModel.generateResponse(msg, 'User', 'test-user');

console.log(`Message: "${msg}"`);
console.log(`Predicted Category: ${category}`);
console.log(`Response: "${response}"`);

// Check scoring
console.log('\n📊 Scoring Analysis:');
console.log('Keywords that might match:');
console.log('- "calm" → likely in sadness or fear keywords?');
console.log('- "help" → request keyword?');
console.log('- "down" → sadness keyword!');
console.log('\n⚠️ Issue: "down" in "calm down" is matching sadness category (missing someone response)');
console.log('Expected: Should trigger anxiety/grounding response (fear category or help category)');
