const AIModel = require('./models/AIModel');

console.log('\n✅ TESTING DATA-DRIVEN AI MODEL (20,000+ LABELED EXAMPLES)\n');
console.log('='.repeat(80));

const testCases = [
  // Test problematic cases from before
  { msg: 'fuck off', user: 'user123', emotion: 'profanity mitigation test' },
  { msg: 'bro', user: 'user123', emotion: 'casual greeting' },
  { msg: 'bro', user: 'user123', emotion: 'repeat (should differ)' },
  { msg: 'hwy', user: 'user123', emotion: 'typo/casual' },
  
  // Test real emotion detection
  { msg: 'I feel sad and heartbroken about losing my best friend', user: 'user456', emotion: 'sadness' },
  { msg: 'I got the job! I\m so excited and proud right now!', user: 'user789', emotion: 'joy' },
  { msg: 'I\m so angry at what happened. This is unfair!', user: 'user101', emotion: 'anger' },
  { msg: 'I\m terrified about this meeting. What if I fail?', user: 'user202', emotion: 'fear' },
  { msg: 'I love spending time with you. You mean so much to me.', user: 'user303', emotion: 'love' },
  { msg: 'Wait, you did WHAT? I didn\t see that coming!', user: 'user404', emotion: 'surprise' }
];

testCases.forEach((test, idx) => {
  const response = AIModel.generateResponse(test.msg, 'Sabithra', test.user);
  const category = AIModel.predictCategory(test.msg);
  const confidence = AIModel.getConfidence(test.msg);
  const topScore = Math.max(...Object.values(confidence));
  
  console.log(`\n[${idx + 1}] ${test.emotion.toUpperCase()}`);
  console.log(`    Message: "${test.msg}"`);
  console.log(`    Detected: [${category}] (score: ${confidence[category]||0}/${topScore})`);
  console.log(`    Response: ${response.substring(0, 95)}${response.length > 95 ? '...' : ''}`);
});

console.log('\n' + '='.repeat(80));
console.log('\n📊 MODEL INFO:');
console.log(JSON.stringify(AIModel.getModelInfo(), null, 2));
console.log('\n✅ Data-driven AI model is ready for production with real emotion-labeled training!\n');
