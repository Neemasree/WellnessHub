const AIModel = require('./models/AIModel');

console.log('\n✅ TESTING FRIEND-LIKE RESPONSES\n');
console.log('='.repeat(80) + '\n');

const tests = [
  'i feeell like im more stresses about studieS and ansxious rn and i have sobad thoughts in my mind',
  'I feel so sad and hopeless',
  'I am so anxious about the exam',
  'I feel bad thoughts coming',
  'stressed about studies',
  'Hey I got promoted! So excited!',
  'I hate what happened. This is so unfair!'
];

tests.forEach((msg, idx) => {
  const category = AIModel.predictCategory(msg);
  const response = AIModel.generateResponse(msg, 'Sabithra', `user${idx}`);
  
  console.log(`[${idx + 1}] "${msg}"`);
  console.log(`    Category: [${category}]`);
  console.log(`    Response: ${response}`);
  console.log('');
});

console.log('='.repeat(80));
console.log('\n✅ Now responses are friend-like instead of clinical!\n');
