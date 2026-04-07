const aiModel = require('./models/AIModel');

console.log('\n🔍 Testing Exam Tips Request\n');

const testCases = [
  { msg: 'what ti do now', description: 'Typo version of what to do' },
  { msg: 'give some exam tips', description: 'Request for exam advice (practical, not anxiety)' },
  { msg: 'exam tips please', description: 'Practical exam request' },
  { msg: 'how to study for exams', description: 'Study advice request' },
  { msg: 'ok my academics is so heavyy', description: 'Academic stress (should be fear)' },
];

testCases.forEach((test) => {
  const category = aiModel.predictCategory(test.msg);
  const response = aiModel.generateResponse(test.msg, 'User', 'test-user');
  
  console.log(`Message: "${test.msg}"`);
  console.log(`Description: ${test.description}`);
  console.log(`Category: ${category}`);
  console.log(`Response: "${response.substring(0, 100)}..."\n`);
});
