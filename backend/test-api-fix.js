const AIModel = require('./models/AIModel.js');

console.log('\n✨ TESTING: Full AI Model - Greeting, Meta-Questions & Emotions');
console.log('='.repeat(80));

const testCases = [
  { msg: 'ok my academics is so heavyy', desc: 'Academic stress (FIXED BUG)', expected: 'fear' },
  { msg: 'hey', desc: 'Pure greeting', expected: 'greeting' },
  { msg: 'bro i am really stressed about exams', desc: 'Exam anxiety', expected: 'fear' },
  { msg: 'how are you', desc: 'Meta-question about bot (NEW)', expected: 'inquiry' },
  { msg: 'what are you', desc: 'Another meta-question (NEW)', expected: 'inquiry' },
  { msg: 'I\'m really sad', desc: 'Clear sadness', expected: 'sadness' },
  { msg: 'I love you', desc: 'Love expression', expected: 'love' }
];

let passed = 0;
testCases.forEach(test => {
  const category = AIModel.predictCategory(test.msg);
  const response = AIModel.generateResponse(test.msg, 'there', 'test-user-' + Date.now());
  const match = category === test.expected ? '✅' : '❌';
  if (category === test.expected) passed += 1;
  
  console.log(`\n${match} "${test.msg}"`);
  console.log(`   ${test.desc}`);
  console.log(`   Expected: ${test.expected}, Got: ${category}`);
  console.log(`   Response: ${response.substring(0, 70)}...`);
});

console.log('\n' + '='.repeat(80));
console.log(`\n✨ Results: ${passed}/${testCases.length} tests passed\n`);

if (passed === testCases.length) {
  console.log('🎉 ALL SCENARIOS WORKING! Greeting override fixed + Meta-questions handled!');
} else {
  console.log('⚠️  Some tests failed');
}
