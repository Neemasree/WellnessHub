const ai = require('./models/AIModel.js');

const testMsg = 'what to do now';
console.log('\n🔍 DEBUG: Classification for "' + testMsg + '"\n');

const lower = testMsg.toLowerCase().trim();

// Check meta-question detection
const questionWords = ['how', 'what', 'why', 'when', 'where', 'who'];
const startsWithQuestion = questionWords.some(q => lower.startsWith(q));
const hasKeywords = lower.includes('you') || lower.includes('are') || lower.includes('this') || lower.includes('bot');
const isMetaQuestion = startsWithQuestion && hasKeywords;

console.log('Meta-question detection:');
console.log('  Starts with question word?', startsWithQuestion);
console.log('  Contains you/are/this/bot?', hasKeywords);
console.log('  isMetaQuestion?', isMetaQuestion);

const category = ai.predictCategory(testMsg);
const response = ai.generateResponse(testMsg, 'there', 'test-user');

console.log('\nPrediction:');
console.log('  Category:', category);
console.log('  Response:', response.substring(0, 100) + '...\n');

console.log('Issue: Should respond with supportive guidance, not inquiry meta-response');
