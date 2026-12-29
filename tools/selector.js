'use strict';
const el = id => document.getElementById(id);
const answers = {A:{}, B:{}};
let active = [];
function node(tag, text) {
  const e = document.createElement(tag);
  e.textContent = text;
  return e;
}
for (const group of ['platforms', 'needs']) {
  for (const [id, [name]] of Object.entries(Selector[group])) {
    const label = node('label', name);
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = id;
    input.checked = ['amazon','shopee','team'].includes(id);
    input.onchange = () => {
      if (!input.checked) for (const side of Object.values(answers)) delete side[id];
      render();
    };
    label.prepend(input);
    el(group).append(label);
  }
}
function report() {
  el('results').replaceChildren();
  for (const [plan, data] of Object.entries(answers)) {
    const card = document.createElement('div');
    const state = Selector.verdict(active, data);
    card.className = state.failed ? 'failed' : state.unknown ? 'todo' : 'met';
    card.append(node('strong', '方案 ' + plan + ' · ' + state.label),
      node('small', '必需 ' + state.count + ' 项，未核对 ' + state.unknown + ' 项，不满足 ' + state.failed + ' 项'));
    el('results').append(card);
  }
}
function render() {
  active = Selector.questions([...document.querySelectorAll('input:checked')].map(i => i.id));
  el('rows').replaceChildren();
  for (const row of active) {
    const line = document.createElement('div');
    const prompt = document.createElement('div');
    prompt.append(node('strong', row.label + (row.required ? '' : '（参考）')), node('p', row.ask));
    line.append(prompt);
    for (const plan of ['A','B']) {
      const select = document.createElement('select');
      select.setAttribute('aria-label', '方案 ' + plan + ' · ' + row.label);
      for (const [value, title] of Object.entries(Selector.states)) select.add(new Option(plan + ' · ' + title, value));
      select.value = answers[plan][row.id] || 'unknown';
      select.onchange = () => { answers[plan][row.id] = select.value; report(); };
      line.append(select);
    }
    el('rows').append(line);
  }
  report();
}
el('save').onclick = () => {
  const text = Selector.exportTable(active, answers.A, answers.B);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], {type:'text/markdown;charset=utf-8'}));
  link.download = 'browser-checklist.md';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 3000);
};
el('clear').onclick = () => {
  for (const input of document.querySelectorAll('input')) input.checked = false;
  answers.A = {}; answers.B = {}; render();
};
render();
el('loading').hidden = true;
el('app').hidden = false;
