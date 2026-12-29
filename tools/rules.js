// Rules describe the buyer's requirements, not any vendor's capabilities.
const Selector = (() => {
  'use strict';
  const platforms = {
    amazon: ['亚马逊', '同店铺不同站点如何配置登录验证？日本站单列，区分 Passkey 和二步验证。'],
    tiktok: ['TikTok Shop', '接班人是否有权完成验证？确认卖家后台的绑定方式、负责人和备班安排。'],
    shopee: ['Shopee', '同一市场的多个店铺如何分组？哪些成员能看组，哪些成员能进店？'],
    temu: ['Temu', '报价包含哪些站点、设备和服务？记录优惠到期后的完整续费金额。'],
    ozon: ['Ozon', '套餐适用的站点、注册类型与实际店铺是否一致？由谁管理线路变更？']
  };
  const needs = {
    team: ['多人轮班', '谁可以查看、修改和提交？接班和离职时，原成员的授权分别如何处理？'],
    parallel: ['避免重复修改', '两人同时打开同一家店时如何协调？能否查到操作人和变更时间？'],
    batch: ['批量铺货', '能否按平台、站点、店铺、SKU 分开核对？失败项如何单独记录？'],
    local: ['海外本土店', '注册类型、合法经营主体和当地站点要求是否相符？记录资料负责人。'],
    ai: ['AI 辅助', '如何限定可访问店铺和只读范围？哪些操作需要人工确认，在哪里看分店记录？'],
    network: ['网络与 IP', '谁提供网络？区分含网络服务的设备和本地设备，记录站点、注册类型、费用及故障联系人。'],
    assistant: ['本地助手接入', '现有助手能否在授权范围内读页面、填表或选文件？模型、执行工具和提交确认分别由谁负责？'],
    move: ['更换工具', '列出需重新配置的角色和服务，谁能批准切换、停止和恢复？']
  };
  const common = [
    ['scope', '店铺范围', '两份方案是否覆盖同一批店铺与站点？店铺环境和负责人能否一一对应？'],
    ['cost', '常规费用', '分开列设备、网络、成员和一次性费用，分别核算首年及续费。'],
    ['measure', '操作体验', '在相同设备和时段完成同一项日常工作，分别记录耗时、错误和重试次数。']
  ];
  const states = {unknown: '未核对', yes: '满足', no: '不满足'};
  function questions(selected) {
    const keys = new Set(selected);
    const rows = common.map(([id, label, ask]) => ({id, label, ask, required: id !== 'measure'}));
    for (const [id, [label, ask]] of Object.entries({...platforms, ...needs})) {
      if (keys.has(id)) rows.push({id, label, ask, required: true});
    }
    return rows;
  }
  function status(row, answers) {
    const key = answers[row.id];
    return key === 'yes' || key === 'no' ? key : 'unknown';
  }
  function verdict(rows, answers) {
    const required = rows.filter(r => r.required);
    const failed = required.filter(r => status(r, answers) === 'no').length;
    const unknown = required.filter(r => status(r, answers) === 'unknown').length;
    const label = failed ? '有不满足项' : unknown ? '尚需核对' : '必需项已满足';
    return {failed, unknown, label, count: required.length};
  }
  function describe(rows, answers) {
    const {failed, unknown, label, count} = verdict(rows, answers);
    return label + ' · 必需 ' + count + ' 项，未核对 ' + unknown + ' 项，不满足 ' + failed + ' 项';
  }
  function exportTable(rows, a, b) {
    const lines = rows.map(r => [r.label, r.required ? '必需' : '参考', r.ask,
      states[status(r,a)], states[status(r,b)], ''].join(' | '));
    return ['# 跨境浏览器选型核对单', '', '方案 A：' + describe(rows, a), '',
      '方案 B：' + describe(rows, b), '',
      '| 项目 | 类型 | 要问的问题 | A | B | 证据及日期 |', '| --- | --- | --- | --- | --- | --- |',
      ...lines.map(s => '| ' + s + ' |'), '', '结论只反映填写结果，不是产品排名。空白证据请在内部补齐，不要填写口令或真实账号。', ''].join('\n');
  }
  return {platforms, needs, states, questions, verdict, describe, exportTable};
})();
if (typeof module !== 'undefined') module.exports = Selector;
