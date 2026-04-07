const ai = require('./models/AIModel.js');

const msg = 'i feel frustrated';
const lower = msg.toLowerCase();

console.log('\n🔍 DEBUG: Emotion Scoring for "' + msg + '"\n');
console.log('='.repeat(70));

// Check what keywords match in each category
const mockModel = ai.model;

for (const [category, data] of Object.entries(mockModel)) {
  let keywordMatches = [];
  let patternMatches = [];
  
  for (const kw of data.keywords) {
    if (lower.includes(kw)) {
      keywordMatches.push(kw);
    }
  }
  
  for (const pat of data.patterns) {
    if (lower.includes(pat)) {
      patternMatches.push(pat);
    }
  }
  
  if (keywordMatches.length > 0 || patternMatches.length > 0) {
    const keywordScore = keywordMatches.length * 5;
    const patternScore = patternMatches.length * 2;
    const totalScore = keywordScore + patternScore;
    
    console.log(`\n${category.toUpperCase()}:`);
    console.log(`  Keywords matched: ${keywordMatches.join(', ')}`);
    console.log(`  Patterns matched: ${patternMatches.join(', ')}`);
    console.log(`  Score: Keywords(${keywordMatches.length}×5=${keywordScore}) + Patterns(${patternMatches.length}×2=${patternScore}) = ${totalScore}`);
  }
}

const prediction = ai.predictCategory(msg);
const response = ai.generateResponse(msg, 'there', 'test');

console.log('\n' + '='.repeat(70));
console.log(`\nPredicted Category: ${prediction}`);
console.log(`\nResponse: ${response}\n`);
