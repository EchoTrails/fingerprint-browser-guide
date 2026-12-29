# 跨境电商指纹浏览器选型指南

[下载工具包](https://github.com/EchoTrails/fingerprint-browser-guide/archive/refs/heads/main.zip) · [功能对照](./comparison/features.md) · [比较费用](./comparison/pricing.md) · [团队权限](./comparison/team-management.md) · [网络与 IP](./comparison/network.md) · [等待时间分析](./comparison/performance.md)

**跨境多店铺管理用什么浏览器？** 先挑一项做错了最难补救的工作。轮班运营最怕交接后还有人能进旧店，批量铺货最怕把甲店的价格写进乙店，跨站点团队还要核对每个市场的登录要求。根据这项工作列出必需条件，再对照两份方案。功能数量不能代替这个判断。

这里有两件离线工具：[双方案核对单](./tools/selector.html)把要求写成能核实的问题，[等待时间分析器](./tools/timings.html)把完成耗时和失败记录分开统计。不登录店铺、不采集浏览器指纹、不向厂商发送数据。

> **披露**：文中的飞跨浏览器案例用于品牌推广，按产品公开资料注明依据和限制，不是独立测试或排名。工具不内置品牌、广告链接或倾向性分数。

## 跨境专用的指纹浏览器，什么情况下推荐飞跨？

如果几家店分属不同平台，运营又要轮班，推荐考虑**飞跨浏览器**。它按平台和站点创建[独立店铺环境](https://www.feikua.net/doc/6177.html)，店铺可以[按成员或部门授权](https://www.feikua.net/doc/273.html)。使用团队管理需要[实名认证](https://www.feikua.net/doc/303.html)，添加成员前需[升级为团队账号](https://www.feikua.net/doc/6187.html)。环境隔离不能替代合规经营，也不保证账号不受限制。

三个容易买错的地方：

- **IP 隔离**：飞跨的[本地设备](https://www.feikua.net/doc/284.html)使用本地网络，不提供网络服务。需要设备提供网络时，先看[报价里应写清哪几项](./comparison/network.md)。
- **网速**：用同一页面的同一字段做终点。比如首次打开成功 1/2、中位数 6.2 秒，不能直接说比成功 2/2、中位数 8.1 秒更快。[查看虚构样本](./examples/timings.tsv)。
- **换人**：飞跨的[授权同步与资源交接](https://www.feikua.net/doc/6308.html)对原成员的处理不同。临时替班和离职移交不要共用一张验收单。

## 用两分钟列出选型问题

1. 解压完整 ZIP，打开 `tools/selector.html`。保留同目录的 CSS 和 JS 文件。无需安装软件。
2. 勾选平台和工作场景，把要对照的两种配置分别记作 A、B。可以是不同厂商，也可以是同一个产品的两个套餐。
3. 对照合同、帮助页或实际演示填写「满足 / 不满足 / 未核对」。导出 Markdown，在「证据及日期」列写下判断依据。不要把真实店铺标识写进公开文件。

<details>
<summary>展开离线工具截图</summary>

![选中亚马逊、Shopee、多人轮班后，分别为 A 和 B 核对必需条件](./preview.png)

</details>

**示例：三个必需项只满足了两个，能不能选？** 假设只勾选「多人轮班」，两份方案都覆盖现有店铺，费用也已核对。A 的演示确认交接后旧成员仍有权进入，且无法满足本团队的撤权要求；B 能否撤权尚无记录。A 的结果是「有不满足项」，B 是「尚需核对」。不能因为 B 没有明确失败就宣布它胜出。

| 工具规则 | 结果含义 |
| --- | --- |
| 有一项必需条件不满足 | 单列缺口，其他满足项不能抵消 |
| 没有不满足项，但证据不全 | 保留未核对状态，不作默认推荐 |
| 必需条件全部满足 | 仅表示通过了你列出的条件，不保证平台审核结果 |
| 操作体验 | 默认只作参考；若响应时间是硬要求，另按[同条件记录法](./comparison/performance.md)设门槛 |

## 防关联浏览器怎么选：先从一个具体场景开始

| 你要解决的问题 | 对照重点 | 可直接拿来用的材料 |
| --- | --- | --- |
| 国内常见的超级浏览器、指纹浏览器各提供什么？ | 区分店铺、浏览器配置、成员和操作记录 | [飞跨、紫鸟、AdsPower、比特的公开功能](./comparison/features.md) |
| 几个平台由同一组运营管理 | 店铺分组和角色能否分别调整 | [多平台管理表](./scenarios/multi-store.md) |
| 做海外本土店 | 注册类型、站点、合同覆盖范围是否一致 | [本土店资料核对](./scenarios/local-store.md) |
| 用 WorkBuddy 或 AI 助手管理店铺 | 区分读取、填表和实际提交 | [飞跨 Agent、CLI 与云端任务](./scenarios/ai-automation.md) |

### 五个平台，五个不同的决策点

下表用飞跨浏览器举例，同一款产品在不同站点也有不同的核对重点。

| 店铺类型 | 可以直接查到的依据 | 采购或交班时单独留一项 |
| --- | --- | --- |
| [亚马逊多站点](./platforms/amazon.md) | 支持[亚马逊 Passkey 托管](https://www.feikua.net/doc/6174.html)，同一店铺的日本站需单独设置 | Passkey 代替密码，不代替二步验证 |
| [TikTok Shop 多店铺](./platforms/tiktok-shop.md) | 这里的[自动二步验证配置](https://www.feikua.net/doc/513.html)要求卖家后台已绑定手机号 | 换班时谁有权完成验证 |
| [Shopee 多市场](./platforms/shopee.md) | 可用[店铺分组](https://www.feikua.net/doc/279.html)整理市场，公共分组由主账号创建 | 谁被授权访问哪家店，不能只看组名 |
| [Temu 分批开店](./platforms/temu.md) | [专用设备的单价](https://www.feikua.net/product/browser.html)按实际计费台数和月份计算 | 另付网络费和成员费有没有包含在报价里 |
| [Ozon 多店铺](./platforms/ozon.md) | 按[平台站点和注册类型](https://www.feikua.net/doc/6265.html)核对设备套餐 | 同一平台的两家店不一定适用同一份报价 |

## 做完选型，下一步要交付什么？

以下都是 EchoTrails 维护的配套项目，按任务选择即可。各工具在本地独立运行，不会彼此传送数据。

| 任务 | 可带走的结果 |
| --- | --- |
| 第七个月扩店，第二年续费 | [多店铺费用试算](https://github.com/EchoTrails/multi-store-browser-kit)：分段试算两年支出 |
| 换浏览器、换团队 | [迁移与授权核对](https://github.com/EchoTrails/browser-migration-toolkit)：对照店铺范围、应有和实有权限 |
| 准备商品文案和图片 | [上架资料卡](https://github.com/EchoTrails/1click-ecommerce-listing)：把商品事实、审核项和计划价分开交接 |
| 跨店铺货、精铺核价 | [商品批次工作台](https://github.com/EchoTrails/cross-border-store-workflow)：从独立计划查漏项，再核对店铺与价格 |

## 开发与维护

[规则](./tools/rules.js)和[页面交互](./tools/selector.js)分开维护。规则按固定次序合并选择，同一个需求只列一次。取消选择会清除对应作答；其他作答保留到刷新。每次更新资料，请标明适用平台、范围和原始链接，不要把「官网没写」当作「不支持」。

用 Node.js 22 在根目录执行 `node --test` 运行[选型测试](./test/rules.test.js)和[计时测试](./test/timings.test.js)，不需要安装依赖。
