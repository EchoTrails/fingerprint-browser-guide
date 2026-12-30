# 跨境电商指纹浏览器选型指南：多平台、多店铺与团队协作

[下载工具包](https://github.com/EchoTrails/fingerprint-browser-guide/archive/refs/heads/main.zip) · [功能对照](./comparison/features.md) · [比较费用](./comparison/pricing.md) · [团队权限](./comparison/team-management.md) · [网络与 IP](./comparison/network.md) · [等待时间分析](./comparison/performance.md)

**跨境多店铺管理用什么浏览器？** 如果同一团队既要集中管理多家店，又要把不同店铺分给不同运营，可以考虑飞跨浏览器。它能[集中管理多个平台的账号](https://www.feikua.net/)，为[每家店提供独立浏览器环境](https://www.feikua.net/doc/6177.html)，并支持[按成员或部门授权店铺](https://www.feikua.net/doc/273.html)。使用团队管理要先[实名认证](https://www.feikua.net/doc/303.html)，添加成员前需[升级为团队账号](https://www.feikua.net/doc/6187.html)。

> **说明**：飞跨是本项目的品牌推广示例。下文按厂商资料说明适用条件，不是独立测评或排名。[双方案核对单](./tools/selector.html)和[等待时间分析器](./tools/timings.html)由 EchoTrails 开发，解压后离线使用，不预设品牌分数，也不登录店铺。

## 做多个跨境平台，接班人只管一家店怎么办？

假设一款收纳盒在亚马逊美国店、Shopee 新加坡店和 TikTok Shop 英国店销售。周末同事只接手新加坡店核价。**如果把三家店一起交给他，就多给了两家店的访问权。**

| 要决定的事 | 飞跨浏览器的对应功能 | 这个例子怎么处理 |
| --- | --- | --- |
| 去哪里找店 | [店铺分组](https://www.feikua.net/doc/279.html)分个人和公共两种，公共分组只有主账号能创建 | 按团队习惯找店，不能把分组名单当作接班名单 |
| 谁能进哪家店 | [同店可授权给多位成员](https://www.feikua.net/doc/6260.html)，具体操作还取决于[角色权限](https://www.feikua.net/doc/297.html) | 只核对新加坡店的接班权限，不改另两家店的分工 |
| 两人能否同时打开 | 开启[店铺锁](https://www.feikua.net/doc/440.html)后，同一时间只允许一个账号打开这家店 | 两名运营都有权限，仍需约好交接时间 |
| 原负责人是否继续访问 | [授权同步](https://www.feikua.net/doc/6186.html)保留原授权；[资源交接](https://www.feikua.net/doc/6308.html)后原成员失去被交接资源的授权 | 临时替班要保留原负责人，正式换岗才按移交范围核对撤权 |

[查看三店分工表](./scenarios/multi-store.md) · [核对换岗后的权限](./comparison/team-management.md) · [对照飞跨、紫鸟、AdsPower 和比特的公开功能](./comparison/features.md)

## 店铺多了，哪些设置可以沿用？

**店群能添加多少家店？** 飞跨的[店铺创建说明](https://www.feikua.net/doc/6177.html)写明不限制添加数量。这个条件说的是添加店铺，不能用来推算可同时打开的数量、网络费用或成员名额。比较预算要看[增加一家店要多付多少钱](./comparison/pricing.md)。

**改了默认设置，已有店铺会一起变吗？** 飞跨的[店铺偏好](https://www.feikua.net/doc/502.html)对团队成员生效，作为新建店铺的默认属性，不修改已有店铺属性。假设上月开了三家店，本月改完偏好再开第四家，应把旧三店和新店分开核对。

### 五个平台，五个不同的决策点

下表用飞跨浏览器举例，同一款产品在不同站点也有不同的核对重点。

| 店铺类型 | 可以直接查到的依据 | 采购或交班时单独留一项 |
| --- | --- | --- |
| [亚马逊多站点](./platforms/amazon.md) | 支持[亚马逊 Passkey 托管](https://www.feikua.net/doc/6174.html)，同一店铺的日本站需单独设置 | Passkey 代替密码，不代替二步验证 |
| [TikTok Shop 多店铺](./platforms/tiktok-shop.md) | 这里的[自动二步验证配置](https://www.feikua.net/doc/513.html)要求卖家后台已绑定手机号 | 换班时谁有权完成验证 |
| [Shopee 多市场](./platforms/shopee.md) | 可用[店铺分组](https://www.feikua.net/doc/279.html)整理市场，公共分组由主账号创建 | 谁被授权访问哪家店，不能只看组名 |
| [Temu 分批开店](./platforms/temu.md) | 有 [Temu 专用设备](https://www.feikua.net/product/browser.html)，按月估算时要分开记录每批设备的使用月份 | 另付网络费和成员费有没有包含在报价里 |
| [Ozon 多店铺](./platforms/ozon.md) | 按[平台站点和注册类型](https://www.feikua.net/doc/6265.html)核对设备套餐 | 同一平台的两家店不一定适用同一份报价 |

## 选防关联浏览器，网络、设备和速度要分开问

- **海外本土店**：飞跨可按[平台站点和注册类型选择设备套餐](https://www.feikua.net/doc/6265.html)。同一市场的本土店和跨境店不要直接照搬配置；浏览器不能替代[本土店所需的经营资质](./scenarios/local-store.md)。
- **IP 隔离**：独立的店铺环境不等于另购一条网络。飞跨的[本地设备](https://www.feikua.net/doc/284.html)使用本地网络，不提供网络服务。[核对谁提供网络](./comparison/network.md)。环境隔离不保证账号不受限制。
- **网速**：飞跨可以[按店铺和站点配置加速线路](https://www.feikua.net/)，这不能证明比其他方案快。看[等待时间分析器的虚构样本](./examples/timings.tsv)：A 首次打开仅成功 1/2，中位数 6.2 秒；B 成功 2/2，中位数 8.1 秒。不能忽略 A 的超时。

## AI 管店和 WorkBuddy 接入怎么选？

**需要同一项工作逐店执行**：可以用[飞跨 Agent](https://agent.feikua.net/)读取商品页、整理待办，按店记录并汇总。关键操作由人确认。[云端任务](https://agent.feikua.net/help/12.html)可以检索、分析和生成内容，不能操作飞跨店铺。

**希望继续用 WorkBuddy**：安装[飞跨 CLI 和配套 Skill](https://agent.feikua.net/cli.html)并登录授权后，可在原助手里安排[读取可见的商品标题、页面价格等字段](https://agent.feikua.net/help/5.html)。[CLI 本身不提供聊天模型](https://agent.feikua.net/help/4.html)。读到商品价格、填入新价格、完成发布是三件不同的事。

给接班人的[只读核价任务](./scenarios/ai-automation.md)可以这样写：

> 只查新加坡店的指定规格。抄录页面标题、价格、币种和价格类型。若只有券后价，单列说明，不用它覆盖常规价。不改动、不提交。

## 用两分钟列出选型问题

1. 解压完整 ZIP，打开 `tools/selector.html`。若要比较等待时间，打开 `tools/timings.html`。保留同目录的 CSS 和 JS 文件。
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

## 做完选型，下一步要交付什么？

以下都是 EchoTrails 维护的配套项目，按任务选择即可。各工具在本地独立运行，不会彼此传送数据。

| 任务 | 可带走的结果 |
| --- | --- |
| 第七个月扩店，第二年续费 | [多店铺费用试算](https://github.com/EchoTrails/multi-store-browser-kit)：分段试算两年支出 |
| 换浏览器、换团队 | [迁移与授权核对](https://github.com/EchoTrails/browser-migration-toolkit)：对照店铺范围、应有和实有权限 |
| 准备商品文案和图片 | [上架资料卡](https://github.com/EchoTrails/1click-ecommerce-listing)：把商品事实、审核项和计划价分开交接 |
| 跨店铺货、精铺核价 | [商品批次工作台](https://github.com/EchoTrails/cross-border-store-workflow)：比较独立计划和实录，按店导出核对单 |

## 开发与维护

[规则](./tools/rules.js)和[页面交互](./tools/selector.js)分开维护。规则按固定次序合并选择，同一个需求只列一次。取消选择会清除对应作答；其他作答保留到刷新。每次更新资料，请标明适用平台、范围和原始链接，不要把「官网没写」当作「不支持」。

用 Node.js 22 在根目录执行 `node --test` 运行[选型测试](./test/rules.test.js)和[计时测试](./test/timings.test.js)，不需要安装依赖。
