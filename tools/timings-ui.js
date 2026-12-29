'use strict';
const byId = id => document.getElementById(id);
const data = byId('data'), cards = byId('cards'), save = byId('save');
let output = '';
function change() {
  save.disabled = true;
  output = '';
  cards.replaceChildren();
  byId('error').textContent = '';
}
function text(tag,value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}
function run() {
  change();
  try {
    const rows = Timings.summarize(data.value);
    for (const r of rows) {
      const card = document.createElement('section');
      const duration = !r.m ? '无记录' : !r.n ? '没有完成样本' : r.median + ' 秒 · 中位数';
      card.append(text('h2',r.key+'　方案 '+r.plan),text('strong',duration),
        text('p','完成 '+r.n+'/'+r.m+'　未完成率 '+r.rate+'　超时 '+r.timeout+'　报错 '+r.error));
      cards.append(card);
    }
    output = (data.value.trim() === Timings.sample ? '虚构示例，非实测。\n\n' : '') + Timings.report(rows);
    save.disabled = false;
  } catch (error) { byId('error').textContent = error.message; }
}
function demo() { data.value = Timings.sample; run(); }
data.oninput = change;
byId('sample').onclick = demo;
byId('clear').onclick = () => { change(); data.value = Timings.header+'\n'; data.focus(); };
byId('run').onclick = run;
save.onclick = () => {
  if (!output) return;
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([output],{type:'text/markdown;charset=utf-8'}));
  link.download = 'timings.md'; link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),3000);
};
demo();
