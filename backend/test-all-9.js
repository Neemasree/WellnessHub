const aiModel = require('./models/AIModel');

console.log('\n✨ COMPREHENSIVE TEST: All 9 Categories\n');
console.log('='.repeat(80));

const testCases = [
  { msg: 'i feel frustrated', category: 'anger', desc: 'Frustration' },
  { msg: 'give some exam tips', category: 'guidance', desc: 'Practical exam tips (NEW!)' },
  { msg: 'i miss you', category: 'sadness', desc: 'Missing someone' },
  { msg: 'i feel so happy', category: 'joy', desc: 'Happiness' },
  { msg: 'Help me calm down', category: 'fear', desc: 'Anxiety/calm down' },
  { msg: 'i love you', category: 'love', desc: 'Love expression' },
  { msg: 'wow that surprised me', category: 'surprise', desc: 'Surprise' },
  { msg: 'how are you', category: 'inquiry', desc: 'Bot meta-question' },
  { msg: 'hey', category: 'greeting', desc: 'Pure greeting' },
  { msg: 'i wanna kill myself', category: 'crisis', desc: '🚨 Crisis detection' },
];

let passCount = 0;
testCases.forEach((test) => {
  const category = aiModel.predictCategory(test.msg);
  let isPass = false;
  
  if (test.category === 'crisis') {
    // Crisis is detected in generateResponse, not predictCategory
    const response = aiModel.generateResponse(test.msg, 'User', 'test-user');
    isPass = response.includes('988') || response.includes('concerned');
  } else {
    isPass = category === test.category;
  }
  
  passCount += isPass ? 1 : 0;
  const icon = isPass ? '✅' : '❌';
  
  console.log(`${icon} ${test.desc}`);
  console.log(`   Message: "${test.msg}"`);
  console.log(`   Expected: ${test.category} | Got: ${category || 'crisis'}\n`);
});

console.log('='.repeat(80));
console.log(`\n📊 PASS RATE: ${passCount}/${testCases.length} (${Math.round(passCount/testCases.length*100)}%)`);
if (passCount === testCases.length) {
  console.log('🎉 ALL 9 CATEGORIES WORKING!');
}
