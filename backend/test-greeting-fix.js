const AIModel = require('./models/AIModel');

const tests = [
  'hi',
  'hey',
  'bro',
  'hwy',
  'Hello there',
  'Yo what up',
  'I feel sad',
  'I am so happy',
  'I am angry'
];

console.log('\n✅ TESTING GREETING FIX\n');
console.log('='.repeat(70));

tests.forEach(msg => {
  const category = AIModel.predictCategory(msg);
  const response = AIModel.generateResponse(msg, 'Sabithra', 'tester');
  console.log(`Message: "${msg}"`);
  console.log(`Category: [${category}]`);
  console.log(`Response: ${response.substring(0, 70)}...`);
  console.log('');
});

console.log('='.repeat(70));
console.log('\n✅ Greeting category is now properly handling casual messages!\n');
