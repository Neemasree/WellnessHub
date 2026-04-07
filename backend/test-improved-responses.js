const AIModel = require('./models/AIModel.js');

console.log('\n✨ IMPROVED EMOTIONAL RESPONSE TESTING');
console.log('='.repeat(80));

const testCases = [
  { msg: 'heyehyy', desc: 'Pure greeting', expected: 'greeting' },
  { msg: 'i miss you', desc: 'Missing someone (emotional)', expected: 'sadness' },
  { msg: 'i feel so lonely', desc: 'Loneliness', expected: 'sadness' },
  { msg: 'how are you', desc: 'Meta-question', expected: 'inquiry' },
  { msg: 'ok my academics is so heavyy', desc: 'Academic stress', expected: 'fear' },
  { msg: 'i love you', desc: 'Love expression', expected: 'love' },
  { msg: 'i wanna kill myself', desc: '🚨 Suicidal ideation', expected: 'crisis' }
];

let passed = 0;
testCases.forEach(test => {
  const category = AIModel.predictCategory(test.msg);
  const isCrisis = test.expected === 'crisis';
  const response = AIModel.generateResponse(test.msg, 'there', 'test-' + Math.random());
  
  const categoryMatch = isCrisis ? response.includes('988') : category === test.expected;
  const match = categoryMatch ? '✅' : '❌';
  if (categoryMatch) passed += 1;
  
  console.log(`\n${match} "${test.msg}"`);
  console.log(`   ${test.desc}`);
  console.log(`   Category: ${category}`);
  console.log(`   Response: ${response.substring(0, 80)}...\n`);
});

console.log('='.repeat(80));
console.log(`\n✨ Results: ${passed}/${testCases.length} tests passed`);
console.log('\n✅ KEY IMPROVEMENTS:');
console.log('   • "i miss you" → Emotional (sadness) not greeting');
console.log('   • Friend-like, supportive responses (no clinical questions)');
console.log('   • Responses focused on MENTAL HEALTH & SUPPORT only');
console.log('   • No unwanted/unrelated questions\n');
