const test = require('node:test');
const assert = require('node:assert/strict');
const {questions, verdict, exportTable, platforms, needs} = require('../tools/rules.js');

test('deduplicates scenarios and ignores unrecognized keys', () => {
  const q = questions(['amazon','amazon','__proto__','move']);
  assert.deepEqual(q.map(r=>r.id), ['scope','cost','measure','amazon','move']);
  assert.equal(questions([...Object.keys(platforms), ...Object.keys(needs)]).length,14);
});
test('an unknown requirement is not consent; a failed requirement takes priority', () => {
  const q = questions(['team']);
  assert.equal(verdict(q,{scope:'yes',cost:'no'}).label,'有不满足项');
  assert.equal(verdict(q,{scope:'yes',cost:'yes',team:'maybe'}).unknown,1);
  assert.equal(verdict(q,{scope:'yes',cost:'yes',team:'yes',measure:'no'}).label,'必需项已满足');
});
test('export keeps the two decisions separate and omits inactive fields', () => {
  const md = exportTable(questions(['local']), {local:'yes',scope:'no'}, {local:'no',move:'no'});
  assert.match(md,/海外本土店.*满足 \| 不满足/);
  assert.ok(!md.includes('更换工具'));
  assert.match(md,/证据及日期/);
});
