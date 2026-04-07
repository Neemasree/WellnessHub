const AIModel = require('./models/AIModel.js');

console.log('\n🚨 TYPO-TOLERANT CRISIS DETECTION TEST');
console.log('='.repeat(80));

const crisisCases = [
  { msg: 'i wanna kill myself', desc: 'Standard suicidal ideation' },
  { msg: 'i wanns kill myslef and die', desc: 'Typos: wanns, myslef' },
  { msg: 'i want to kil myself', desc: 'Typo: kil instead of kill' },
  { msg: 'i want dy', desc: 'Typo: dy instead of die' },
  { msg: 'kill and die now', desc: 'Multiple danger words' },
  { msg: 'i shoudl be dea', desc: 'Misspelled "dead"' },
];

const nonCrisisCases = [
  { msg: 'i feel hopeless about my future', desc: 'Hopelessness (not crisis)' },
  { msg: 'this is killing me', desc: 'Figurative language' },
  { msg: 'i\'m dying laughing', desc: 'Figurative "dying"' },
  { msg: 'i want to kill this project', desc: 'Non-suicide "kill"' },
];

console.log('\n✅ CRISIS TEST CASES (should detect IMMEDIATE or HIGH):\n');
crisisCases.forEach(test => {
  const level = AIModel.detectCrisisLevel(test.msg);
  const isCrisis = level !== 'NONE';
  const icon = isCrisis ? '✅' : '❌';
  console.log(`${icon} "${test.msg}"`);
  console.log(`   ${test.desc} → Level: ${level}\n`);
});

console.log('\n✅ NON-CRISIS TEST CASES (should detect NONE):\n');
nonCrisisCases.forEach(test => {
  const level = AIModel.detectCrisisLevel(test.msg);
  const isSafe = level === 'NONE';
  const icon = isSafe ? '✅' : '⚠️';
  console.log(`${icon} "${test.msg}"`);
  console.log(`   ${test.desc} → Level: ${level}\n`);
});

console.log('='.repeat(80) + '\n');
