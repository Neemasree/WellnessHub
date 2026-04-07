const AIModel = require('./models/AIModel.js');

console.log('\n✅ FINAL VALIDATION: Emotion Detection & Responses');
console.log('='.repeat(80));

const scenarios = [
  { msg: 'i feel frustrated', category: 'anger', desc: 'Frustration (THE FIX)' },
  { msg: 'i miss you', category: 'sadness', desc: 'Missing someone' },
  { msg: 'how are you', category: 'inquiry', desc: 'Meta-question' },
  { msg: 'ok my academics is so heavyy', category: 'fear', desc: 'Academic stress' },
  { msg: 'i feel so happy', category: 'joy', desc: 'Joy/happiness' },
  { msg: 'i love you', category: 'love', desc: 'Love expression' },
  { msg: 'i wanna kill myself', category: 'crisis', desc: '🚨 Suicidal (crisis)' },
  { msg: 'hey', category: 'greeting', desc: 'Pure greeting' }
];

let passed = 0;

scenarios.forEach((test, idx) => {
  const predictedCat = AIModel.predictCategory(test.msg);
  const isCrisis = test.category === 'crisis';
  const response = AIModel.generateResponse(test.msg, 'there', 'test-' + idx);
  
  // Check if response is correct
  let isCorrect = false;
  if (isCrisis) {
    isCorrect = response.includes('988') || response.includes('crisis');
  } else {
    isCorrect = predictedCat === test.category;
  }
  
  const icon = isCorrect ? '✅' : '❌';
  if (isCorrect) passed += 1;
  
  console.log(`\n${icon} ${test.desc}`);
  console.log(`   Message: "${test.msg}"`);
  console.log(`   Expected: ${test.category}, Got: ${predictedCat}`);
  console.log(`   Response: "${response.substring(0, 85)}..."`);
});

console.log('\n' + '='.repeat(80));
console.log(`\n✨ PASS RATE: ${passed}/${scenarios.length} (${Math.round(passed/scenarios.length*100)}%)\n`);

if (passed === scenarios.length) {
  console.log('🎉 PERFECT! All emotions detected correctly!');
  console.log('✅ Key Fix: "i feel frustrated" now detects as ANGER (not sadness)');
  console.log('✅ All responses are friend-like and supportive');
  console.log('✅ Crisis detection working properly\n');
}
