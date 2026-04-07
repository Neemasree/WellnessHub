const ai = require('./models/AIModel.js');

const testCases = [
  { msg: 'hey', expected: 'greeting', desc: 'Pure greeting' },
  { msg: 'ok my academics is so heavyy', expected: 'fear', desc: 'Academic stress (ORIGINAL BUG)' },
  { msg: 'bro I\'m so stressed about exams', expected: 'fear', desc: 'Exam anxiety' },
  { msg: 'heyy what up', expected: 'greeting', desc: 'Short greeting' },
  { msg: 'I\'m really sad', expected: 'sadness', desc: 'Clear sadness' },
  { msg: 'I love you', expected: 'love', desc: 'Love expression' }
];

console.log('\n✅ TESTING AI MODEL CLASSIFICATION - Greeting Override Fix:\n');
console.log('=' .repeat(70));

let passed = 0;
testCases.forEach(test => {
  const predicted = ai.predictCategory(test.msg);
  const match = predicted === test.expected;
  const icon = match ? '✅' : '❌';
  passed += match ? 1 : 0;
  
  console.log(`\n${icon} "${test.msg}"`);
  console.log(`   ${test.desc}`);
  console.log(`   Expected: ${test.expected}, Got: ${predicted}`);
});

console.log('\n' + '='.repeat(70));
console.log(`\nResults: ${passed}/${testCases.length} tests passed\n`);

if (passed === testCases.length) {
  console.log('🎉 BUG FIXED! All emotion classifications working correctly!');
} else {
  console.log('⚠️  Some tests failed - review classification logic');
}
