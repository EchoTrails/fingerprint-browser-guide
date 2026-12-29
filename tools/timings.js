// Summarize observations only. No benchmarks, URLs or telemetry.
const Timings = (() => {
  'use strict';
  const sample = "条件组\t场景\t方案\t结果\t秒数\nUS-1\t首次\tA\t完成\t6.2\nUS-1\t首次\tB\t完成\t8\nUS-1\t首次\tA\t超时\t-\nUS-1\t首次\tB\t完成\t8.2\nUS-1\t切换\tA\t完成\t2.5\nUS-1\t切换\tB\t报错\t-\nUS-1\t切换\tA\t完成\t3\nUS-1\t切换\tB\t完成\t2.6";
  const header = sample.split('\n')[0];
  function summarize(input) {
    if (input.length > 300000) throw Error('输入过长，最多 30 万字符。');
    const lines = input.replace(/^\uFEFF/,'').split(/\r?\n/);
    if (lines.shift() !== header) throw Error('请保留示例的五列表头，列间用制表符。');
    const groups = new Map();
    let total = 0;
    lines.forEach((line,i) => {
      if (!line.trim()) return;
      if (++total > 3000) throw Error('每次最多 3000 条，请分批。');
      const fail = msg => { throw Error('第 ' + (i+2) + ' 行：' + msg); };
      const cells = line.split('\t').map(x => x.trim());
      const [id,scene,plan,result,time] = cells;
      if (cells.length !== 5 || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,23}$/.test(id)) fail('请填五列；条件组用 1–24 位代号，以字母或数字开头，可含 - 和 _。');
      if (!['首次','切换'].includes(scene) || !['A','B'].includes(plan)) fail('场景填首次或切换，方案填 A 或 B。');
      if (!['完成','超时','报错'].includes(result)) fail('结果填完成、超时或报错。');
      if (result === '完成') {
        if (!/^(0|[1-9]\d{0,4})(\.\d{1,3})?$/.test(time) || Number(time) <= 0) fail('完成秒数应大于 0，整数最多五位、小数最多三位。');
      } else if (time !== '-') fail('未完成的秒数用短横线 - 表示。');
      const key = id + ' / ' + scene;
      if (!groups.has(key)) groups.set(key, {A:[],B:[]});
      // Milliseconds keep half-step medians exact before formatting.
      groups.get(key)[plan].push(result === '完成' ? Math.round(Number(time)*1000) : result);
    });
    if (!total) throw Error('请在表头下填写观察记录。');
    const rows = [];
    for (const [key,plans] of groups) {
      for (const [plan,values] of Object.entries(plans)) {
        const ms = values.filter(Number.isInteger).sort((x,y) => x-y);
        const n = ms.length, m = values.length;
        const median = n ? (ms[Math.floor((n-1)/2)] + ms[Math.floor(n/2)]) / 2000 : null;
        const rate = m ? ((m-n)*100/m).toFixed(1)+'%' : '—';
        rows.push({key, plan, n, m, median, rate,
          timeout:values.filter(v => v === '超时').length,
          error:values.filter(v => v === '报错').length});
      }
    }
    return rows;
  }
  function report(rows) {
    return ['# 两方案等待时间记录', '',
      '仅描述输入的操作记录。请自行确认同组条件一致，不代表带宽、稳定性或品牌排名。', '',
      '| 条件组 / 场景 | 方案 | 完成 / 总数 | 中位数（秒） | 超时 | 报错 | 未完成率 |',
      '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
      ...rows.map(r => '| ' + [r.key,r.plan,r.n+'/'+r.m,r.median ?? '—',r.timeout,r.error,r.rate].join(' | ')+' |'),
      '', '中位数只统计已完成的记录。无记录或没有完成样本时，不用 0 代替缺失值。',''].join('\n');
  }
  return {header,sample,summarize,report};
})();
if (typeof module !== 'undefined') module.exports = Timings;
