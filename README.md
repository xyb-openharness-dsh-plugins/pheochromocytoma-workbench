# 小铬宝工作台 · 嗜铬细胞瘤/副神经节瘤

嗜铬细胞瘤与副神经节瘤（PPGL）患者及家属工作台：MN/NMN/3-MT分泌谱、术前alpha阻滞与卧立位血压心率监测、SDHB基因簇分型与核医学随访

这是接入骨架，尚未实现真实业务。初始化后先将 [项目设计提示词](docs/DESIGN-PROMPT.md) 交给当前Agent；它应展示实际路径并以已有用户/场景/流程素材对齐设计者、研究与取舍原则。癌种项目另有 [完整专用提示词](prompts/NEW-CANCER-WORKBENCH.md)。需求见 [BRIEF](docs/BRIEF.md)，规格见 [SPEC](docs/SPEC.md)，任务见 [TASKS](docs/TASKS.md)；先读 [AGENTS](AGENTS.md)。CLI输出交接与首问，实际对话由Agent接续。

## 疾病概要

### 定义

嗜铬细胞瘤与副神经节瘤（Pheochromocytoma and Paraganglioma, PPGL）是一类起源于肾上腺髓质（嗜铬细胞瘤，约占 80%–85%）或肾上腺外自主神经节（副神经节瘤，约占 15%–20%）的罕见神经内分泌肿瘤，常以阵发性或持续性儿茶酚胺过量分泌为特征，引起难治性高血压、心悸、头痛、大汗三联征及代谢紊乱，也可表现为无分泌功能的头颈部副神经节瘤。PPGL 具有极高的遗传异质性，约 35%–40% 的患者存在胚系致病性基因突变，按转录组与致病通路主要分为 **Cluster 1（假缺氧通路：`SDHA/SDHB/SDHC/SDHD/SDHAF2`、`VHL`、`FH`、`EPAS1` 等）** 与 **Cluster 2（激酶信号通路：`RET`、`NF1`、`TMEM127`、`MAX` 等）**；其中 `SDHB` 突变与更高的转移风险密切相关，需终身结构化随访。

### 医学资料规范和指南情况

国际与国内核心循证指南包括美国内分泌学会（Endocrine Society）《嗜铬细胞瘤与副神经节瘤临床实践指南》（JCEM 2014 及后续共识更新）、欧洲内分泌学会（ESE）《嗜铬细胞瘤/副神经节瘤切除术后长期随访临床实践指南》、欧洲肿瘤内科学会（ESMO）神经内分泌肿瘤指南、NCCN 神经内分泌与肾上腺肿瘤指南，以及《中国嗜铬细胞瘤和副神经节瘤诊断治疗专家共识》。生化筛查以**血浆游离甲氧基肾上腺素（MN）、去甲变肾上腺素（NMN）及 3-甲氧基酪胺（3-MT）**或 **24 小时尿分馏甲氧基肾上腺素类**为金标准；功能影像学推荐依据基因簇选择 **⁶⁸Ga-DOTATATE PET/CT**、**¹⁸F-FDOPA PET/CT** 或 **¹²³I-MIBG 显像**；并明确强调所有患者均应考虑胚系基因检测与多学科（MDT）评估。

### 目前治疗全景概要

局限期 PPGL 的根治性手段为**手术完整切除**（肾上腺肿瘤多采用微创腹腔镜或后腹腔镜手术），但**术前准备是围手术期安全的核心生命线**：必须提前 7–14 天启动足量 **α 受体阻滞剂**（如酚苄明 phenoxybenzamine 或选择性 α1 阻滞剂多沙唑嗪 doxazosin）联合高钠高水饮食扩容，以预防术中麻醉或肿瘤触碰诱发致死性儿茶酚胺危象。指南明确设定安全红线：**在未充分 α 受体阻滞前，严禁单独使用 β 受体阻滞剂**，以免失去 β2 介导的血管舒张代偿而触发严重高血压危象与肺水肿。围手术期需双轨监测卧位/立位收缩压与心率达标情况及血细胞比容（HCT）扩容表现；对于转移性或不可切除 PPGL，可采用 ¹³¹I-MIBG 靶向核素治疗、肽受体放射性核素治疗（PRRT，如 ¹⁷⁷Lu-DOTATATE）、CVD 方案化疗或舒尼替尼等靶向治疗。

### 发展趋势

近年来 PPGL 诊疗正加速迈向**基因簇驱动的精准分层与个体化核医学诊疗（Theranostics）**：一方面，基于 Cluster 1（假缺氧/HIF-2α 通路）与 Cluster 2 的分子分型正直接指导影像学示踪剂选择（如 `SDHx` 相关肿瘤优选 ⁶⁸Ga-DOTATATE PET/CT）与术后终身随访频率；另一方面，高特异性 **HIF-2α 抑制剂**（如 belzutifan，NCT04924075）在局部晚期或转移性 PPGL 中展现出突破性客观缓解率，结合长效生长抑素类似物及新型靶向放射性核素（¹⁷⁷Lu-DOTATATE / 高比活度 ¹³¹I-MIBG），正在重塑不可切除或转移性 PPGL 的长期控制格局。

## 开发顺序

先共创SPEC和候选数据关系，再交付HTML交互工作台；由用户确认对应版本/模块后，复核SCHEMA/API并实现生产功能。确认记录见docs/PROTOTYPE-REVIEW.md；模型不依赖前端Tab/流程。模板骨架不是业务已确认。

## 当前能力

- 一个 DSH 工作台注册、认证的健康接口、版本展示与标准/大字切换。
- 已明确选择布局：business-first。business-first 使用 customFrame；模板不创建会话或复制聊天。需要 AI 协助时按官方合同接入原生 conversation 和会话管理。
- 无业务数据库、无演示患者、无真实密钥；所有业务页按确认 spec 逐项实现。

## 开发与本地验收

需要 Node.js 22+、Git、包管理器和可用 DSH Desktop；采用 SQLite 时另核验 node:sqlite 版本条件。宿主 peers 的范围仅是模板基线，请与目标 Desktop 实际依赖核对。

```bash
npm install
npm run check
npm run pack:check
npm pack
```

`npm run check` 只保证"能装"（语法 + 装包合同），第一天就该是绿的。`npm run audit` 管"还是不是家族里的一员"：版本三处一致、`lib/layout.js` 面板参数单一来源、检查链完整、文档与密钥卫生，**只看代码与文件，不看文档自述**。新项目刚生成时 audit 必然有 fail，那是待办清单；交付/发布前必须清零，存在 fail 不得发布（`npm run release:check` 一次跑完两者）。

跑的时间点：**每次改完**跑 `check`；**G2 原型确认后、写业务代码前**先跑一次 `audit`（这时缺的多是 `lib/layout.js`、`VERSION` 这类结构，越早补越便宜）；**交付/装机前**必须跑 `release:check`；**发布或投稿前**把 `npm run audit --json` 的 `xx/xx 通过 · N 失败 · M 待人工` 抄进 `docs/RELEASE.md` 的「家族一致性」一行。`✗` 是结构缺口（补齐，或在 `docs/DEV-REQUIREMENTS-<日期>.md` 写明偏离理由并由用户确认），`!` 是需人工判断的项（逐条给「已人工确认 / 确实没有」）。

`npm install` 可能按 npm 策略解析 peer；勿为消警告重复打包宿主 runtime。客户端本身是单文件；引入 TS/组件库后需添加构建步骤并保留单文件导出。

本地安装入口以当前 Desktop/CLI 帮助为准。安装后按 [docs/06-VALIDATION-AND-RELEASE.md](docs/06-VALIDATION-AND-RELEASE.md) 与官方自测完成真实 UI 验收，并填写 [docs/ACCEPTANCE.md](docs/ACCEPTANCE.md)。静态检查不代表已加载。

Logo 来源与使用限制见 assets/README.md。许可证、作者、仓库/发布策略由本项目维护者确认后填写；模板默认为 private/UNLICENSED。

感谢小x宝社区、DataElement 社区，以及 sam / hhx / 繁华的 ❤️ 贡献。

初始化来源记录见 `.dsh-wb-starter.json`。更新社区脚手架不会覆盖本项目；需要升级时先用相同确认配置在临时目录生成，再审阅差异。CLI 用法见 [docs/CLI-GIT.md](docs/CLI-GIT.md)。

## HTML先行与数据演进

业务开发前先交付HTML交互工作台原型、实际预览并由用户确认版本/hash和范围。数据设计先区分领域事实、流程状态和页面读模型，走查前端/流程变化、兼容与迁移；原型对象不直接作为表。见[规范](docs/14-HTML-AND-DATA-CONTRACT.md)。
