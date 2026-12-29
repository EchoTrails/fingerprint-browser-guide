const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {sample,header,summarize,report} = require('../tools/timings.js');
const row = 'EU\t首次\tA\t完成\t';
const list = (...lines) => [header,...lines].join('\n');

test('demo and TSV match; separate cold and warm observations and preserve failures',()=>{
  assert.equal(fs.readFileSync(require('node:path').join(__dirname,'../examples/timings.tsv'),'utf8').trimEnd(),sample);
  const rows = summarize('\uFEFF'+sample.replaceAll('\n','\r\n'));
  assert.deepEqual(rows.map(r=>[r.median,r.rate,r.timeout,r.error]),[[6.2,'50.0%',1,0],[8.1,'0.0%',0,0],[2.75,'0.0%',0,0],[2.6,'50.0%',0,1]]);
  assert.match(report(rows),/US-1 \/ 首次 \| A \| 1\/2 \| 6.2/);
});
test('no attempts, no success and a zero failure rate are distinct',()=>{
  const rows = summarize(list('EU\t首次\tB\t超时\t-',row.replace('EU','US')+'1'));
  assert.deepEqual(rows.map(r=>[r.m,r.median,r.rate]),[[0,null,'—'],[1,null,'100.0%'],[1,1,'0.0%'],[0,null,'—']]);
});
test('sort numerically; odd and even medians',()=>{
  assert.equal(summarize(list(row+12,row+2,row+4))[0].median,4);
  assert.equal(summarize(list(row+'0.001',row+'0.002'))[0].median,0.0015);
});
test('malformed or excessive input is not silently discarded',()=>{
  for (const bad of ['','0','-1','0.0001','1e2','Infinity','4\t5']) assert.throws(()=>summarize(list(row+bad)));
  for (const bad of [header,'',list('EU\t切换\tC\t超时\t-'),list('EU\t首次\tA\t报错\t2'),list(...Array(3001).fill(row+1))]) assert.throws(()=>summarize(bad));
});
