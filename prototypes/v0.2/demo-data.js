/* 小铬宝（PheoPal）· PPGL 合成示例数据（严格不含任何判读/定级/资格字段） */
(function (global) {
  'use strict';

  function clone(x) { return JSON.parse(JSON.stringify(x)); }

  var APP_INFO = {
    version: 'v0.1.0',
    build: '2026-11-26',
    notice: '以下为 2 组合成示例档案（仅用于演示工作台功能），所有数值均来自公开指南典型场景模拟；严禁未充分 α 受体阻滞前单用 β 阻滞剂。'
  };

  var METRIC_GROUPS = [
    { key: 'catecholamine', title: '儿茶酚胺代谢谱', desc: '血浆游离 NMN / MN / 3-MT 反映肿瘤分泌特征与术后负荷' },
    { key: 'hemodynamics', title: '围术期卧立位血压与心率', desc: '术前 α 阻滞与扩容达标双轨监测，评估直立性低血压与反射性心动过速' },
    { key: 'metabolic_volume', title: '代谢伴随与扩容指标', desc: '儿茶酚胺过量致空腹血糖升高；高钠水化扩容后 HCT 轻度下降' }
  ];

  var METRIC_DEFS = [
    {
      code: 'plasma_nmn', title: '血浆去甲变肾上腺素 (NMN)', unit: 'nmol/L', group: 'catecholamine', kind: 'numeric',
      refRange: '< 0.90 nmol/L',
      safetyNote: '显著升高常提示去甲肾上腺素分泌优势（常见于 VHL/SDHx 或部分肾上腺嗜铬细胞瘤）；术后 2–6 周复查观察回落情况。'
    },
    {
      code: 'plasma_mn', title: '血浆甲氧基肾上腺素 (MN)', unit: 'nmol/L', group: 'catecholamine', kind: 'numeric',
      refRange: '< 0.50 nmol/L',
      safetyNote: '肾上腺髓质肿瘤典型分泌代谢物，需在静卧采血、停用干扰药物后复测以提高准确度。'
    },
    {
      code: 'plasma_3mt', title: '血浆 3-甲氧基酪胺 (3-MT)', unit: 'nmol/L', group: 'catecholamine', kind: 'numeric',
      refRange: '< 0.18 nmol/L',
      safetyNote: '反映多巴胺代谢通路活跃度，SDHx 突变或头颈部/转移性副神经节瘤中需重点连续追踪。'
    },
    {
      code: 'supine_sbp', title: '卧位收缩压', unit: 'mmHg', group: 'hemodynamics', kind: 'numeric',
      refRange: '术前目标 < 130 mmHg',
      safetyNote: '安全红线：未充分 α 受体阻滞前严禁单用 β 阻滞剂！术前稳步降至 < 130 mmHg 有助降低术中高血压危象波动。'
    },
    {
      code: 'standing_sbp', title: '立位收缩压', unit: 'mmHg', group: 'hemodynamics', kind: 'numeric',
      refRange: '术前目标 > 90 mmHg（无晕厥）',
      safetyNote: '观察 α 阻滞后的体位性降压幅度；若立位收缩压 < 90 mmHg 或明显头晕，需联系医生评估水化扩容或调整滴定速度。'
    },
    {
      code: 'standing_hr', title: '立位心率', unit: 'bpm', group: 'hemodynamics', kind: 'numeric',
      refRange: '术前目标 < 110 bpm（卧位 < 90）',
      safetyNote: 'α 阻滞后常出现反射性心率增快；仅在充分 α 阻滞达标后，若立位心率仍偏快方可遵医嘱加用 β 受体阻滞剂。'
    },
    {
      code: 'fasting_glucose', title: '空腹血糖', unit: 'mmol/L', group: 'metabolic_volume', kind: 'numeric',
      refRange: '3.9 – 6.1 mmol/L',
      safetyNote: '儿茶酚胺过量可抑制胰岛素分泌并促进糖原分解；术后肿瘤切除常可恢复，但围术期需防范术后一过性低血糖。'
    },
    {
      code: 'hct', title: '血细胞比容 (HCT)', unit: '%', group: 'metabolic_volume', kind: 'numeric',
      refRange: '36.0 – 45.0 %（扩容后呈轻度下降）',
      safetyNote: '长期血管收缩导致血液浓缩；充分 α 阻滞配合高钠高水饮食扩容后 HCT 轻度回落，提示血容量逐步恢复。'
    }
  ];

  var FICTIONAL_TRIALS = [
    {
      trialKey: 'NCT-DEMO-PPGL-01',
      title: '【示例】术前选择性 α1 阻滞剂多沙唑嗪与酚苄明围术期血流动力学平稳性观察研究',
      studyType: 'Observational',
      status: 'Recruiting',
      country: '中国（示例）',
      sourceUrl: 'https://clinicaltrials.gov/',
      fictional: true
    },
    {
      trialKey: 'NCT-DEMO-PPGL-02',
      title: '【示例】SDHB 相关副神经节瘤 68Ga-DOTATATE PET/CT 长期随访队列研究',
      studyType: 'Observational',
      status: 'Active, not recruiting',
      country: '多中心（示例）',
      sourceUrl: 'https://clinicaltrials.gov/',
      fictional: true
    }
  ];

  var REAL_SAMPLE_TRIALS = [];
  var SNAPSHOT_META = {
    snapshotDate: '2026-11-26',
    recordCount: 0,
    relevant: 0,
    channels: []
  };

  var PROFILES = {
    'ppgl-a': {
      profileKey: 'ppgl-a',
      name: '陈女士',
      tag: '34岁 · 左肾上腺嗜铬细胞瘤术前 α 阻滞与扩容准备期',
      is_demo: 1,
      createdOn: '2026-10-15',
      meta: {
        stageLabel: '34岁 · 术前 α 阻滞与扩容准备期（第10天）',
        subtypeNote: '左肾上腺占位 4.2 cm · 血浆 NMN/MN 双升高 · 酚苄明滴定中',
        conditionNote: '左肾上腺嗜铬细胞瘤（术前准备期，待行腹腔镜手术）',
        pathologyConfirmed: '生化及 68Ga-DOTATATE / CT 影像支持左肾上腺嗜铬细胞瘤',
        genomicStatus: '外周血 PPGL 胚系基因 Panel 送检中（待回传）',
        preferInterventional: false
      },
      actionPlan: [
        '每日早晚固定测量「卧位 5 分钟 + 立位 3 分钟」血压与心率，记录是否出现鼻塞或起身头晕。',
        '安全红线核对：目前处于酚苄明 α 阻滞滴定第 10 天，严禁在医生评估充分阻滞前自行单用 β 受体阻滞剂。',
        '保持高钠饮食与每日 2.5–3.0 L 水化，术前复查血常规 HCT 与麻醉科/内分泌科会诊评估手术时机。'
      ],
      workups: [
        { id: 'w-a1', date: '2026-10-15', category: '生化筛查', title: '血浆游离甲氧基肾上腺素谱（LC-MS/MS）', status: '已确认', result: 'NMN 4.85 nmol/L，MN 2.18 nmol/L，3-MT 0.14 nmol/L', source: '本院内分泌实验室' },
        { id: 'w-a2', date: '2026-10-20', category: '解剖影像', title: '肾上腺增强 CT', status: '已确认', result: '左侧肾上腺区富血供结节 4.2 × 3.6 cm，边界清', source: '本院放射科' },
        { id: 'w-a3', date: '2026-10-26', category: '核医学显像', title: '68Ga-DOTATATE PET/CT', status: '已确认', result: '左肾上腺病灶 SSTR 高表达（SUVmax 18.4），余全身未见异常浓聚', source: '核医学科' },
        { id: 'w-a4', date: '2026-11-02', category: '胚系基因簇', title: 'PPGL 遗传性基因 Panel（14 基因）', status: '待确认', result: '样本已送检，覆盖 SDHA/SDHB/SDHC/SDHD/VHL/RET/NF1', source: '分子遗传室' }
      ],
      labs: [
        { id: 'la-1', code: 'plasma_nmn', value: 4.85, unit: 'nmol/L', date: '2026-10-15', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.90', source: '初筛采血' },
        { id: 'la-2', code: 'plasma_nmn', value: 4.62, unit: 'nmol/L', date: '2026-11-10', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.90', source: '术前复核' },
        { id: 'la-3', code: 'plasma_mn', value: 2.18, unit: 'nmol/L', date: '2026-10-15', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.50', source: '初筛采血' },
        { id: 'la-4', code: 'plasma_mn', value: 2.05, unit: 'nmol/L', date: '2026-11-10', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.50', source: '术前复核' },
        { id: 'la-5', code: 'plasma_3mt', value: 0.14, unit: 'nmol/L', date: '2026-10-15', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.18', source: '初筛采血' },
        { id: 'la-6', code: 'supine_sbp', value: 168, unit: 'mmHg', date: '2026-11-14', org: '居家自测', method: '电子血压计', refRange: '< 130', source: '阻滞前基线' },
        { id: 'la-7', code: 'supine_sbp', value: 146, unit: 'mmHg', date: '2026-11-18', org: '居家自测', method: '电子血压计', refRange: '< 130', source: '酚苄明 D4' },
        { id: 'la-8', code: 'supine_sbp', value: 132, unit: 'mmHg', date: '2026-11-22', org: '居家自测', method: '电子血压计', refRange: '< 130', source: '酚苄明 D8' },
        { id: 'la-9', code: 'supine_sbp', value: 124, unit: 'mmHg', date: '2026-11-25', org: '住院监测', method: '标准袖带', refRange: '< 130', source: '酚苄明 D11' },
        { id: 'la-10', code: 'standing_sbp', value: 158, unit: 'mmHg', date: '2026-11-14', org: '居家自测', method: '电子血压计', refRange: '> 90', source: '阻滞前基线' },
        { id: 'la-11', code: 'standing_sbp', value: 122, unit: 'mmHg', date: '2026-11-18', org: '居家自测', method: '电子血压计', refRange: '> 90', source: '酚苄明 D4' },
        { id: 'la-12', code: 'standing_sbp', value: 108, unit: 'mmHg', date: '2026-11-22', org: '居家自测', method: '电子血压计', refRange: '> 90', source: '酚苄明 D8' },
        { id: 'la-13', code: 'standing_sbp', value: 102, unit: 'mmHg', date: '2026-11-25', org: '住院监测', method: '标准袖带', refRange: '> 90', source: '酚苄明 D11' },
        { id: 'la-14', code: 'standing_hr', value: 94, unit: 'bpm', date: '2026-11-14', org: '居家自测', method: '电子血压计', refRange: '< 110', source: '阻滞前基线' },
        { id: 'la-15', code: 'standing_hr', value: 112, unit: 'bpm', date: '2026-11-18', org: '居家自测', method: '电子血压计', refRange: '< 110', source: '反射性增快' },
        { id: 'la-16', code: 'standing_hr', value: 104, unit: 'bpm', date: '2026-11-22', org: '居家自测', method: '电子血压计', refRange: '< 110', source: '加用比索洛尔后' },
        { id: 'la-17', code: 'standing_hr', value: 92, unit: 'bpm', date: '2026-11-25', org: '住院监测', method: '心电监护', refRange: '< 110', source: '酚苄明+β阻滞' },
        { id: 'la-18', code: 'fasting_glucose', value: 7.4, unit: 'mmol/L', date: '2026-10-15', org: '本院检验科', method: '静脉血', refRange: '3.9-6.1', source: '阻滞前' },
        { id: 'la-19', code: 'fasting_glucose', value: 6.3, unit: 'mmol/L', date: '2026-11-24', org: '本院检验科', method: '静脉血', refRange: '3.9-6.1', source: '术前复查' },
        { id: 'la-20', code: 'hct', value: 46.2, unit: '%', date: '2026-11-14', org: '本院检验科', method: '血常规', refRange: '36-45', source: '扩容前' },
        { id: 'la-21', code: 'hct', value: 42.1, unit: '%', date: '2026-11-24', org: '本院检验科', method: '血常规', refRange: '36-45', source: '高钠水化 D10' }
      ],
      treatments: [
        {
          id: 'ta-1', kind: 'systemic', date: '2026-11-14', endDate: '2026-11-26',
          title: '术前 α 受体阻滞剂滴定（酚苄明 10mg bid → 20mg bid）',
          category: '术前药物准备', org: '内分泌科', status: '进行中',
          detail: '按指南提前 10–14 天启动酚苄明逐步加量，配合高钠饮食与每日饮水 2.5L 扩容；目前出现轻度鼻塞与卧立位压差缩小，HCT 从 46.2% 降至 42.1%。'
        },
        {
          id: 'ta-2', kind: 'systemic', date: '2026-11-20', endDate: '2026-11-26',
          title: '充分 α 阻滞后联合低剂量 β 受体阻滞剂（比索洛尔 2.5mg qd）',
          category: '心率控制', org: '内分泌科', status: '进行中',
          detail: '在酚苄明充分阻滞第 7 天后因立位心率升至 112 bpm 加用比索洛尔，现立位心率稳定在 92 bpm。安全红线：切勿在未充分 α 阻滞前单用 β 阻滞剂。'
        },
        {
          id: 'ta-3', kind: 'biopsy', date: '2026-11-28', endDate: '2026-11-28',
          title: '计划行后腹腔镜左侧肾上腺肿瘤切除术',
          category: '外科手术节点', org: '泌尿外科/麻醉科', status: '待执行',
          detail: '已完成多学科麻醉会诊，拟备动脉测压与静脉降压泵预案；术后需关注一过性低血压与低血糖监测。'
        }
      ],
      questions: [
        { id: 'qa-1', date: '2026-11-24', text: '目前卧位收缩压 124 mmHg、立位 102 mmHg、HCT 降至 42.1%，是否已达到术前充分扩容与 α 阻滞标准？', status: '待问医生', is_private: false },
        { id: 'qa-2', date: '2026-11-25', text: '胚系基因 Panel 结果如果提示 SDHx 或 VHL 变异，术后随访频率需要如何调整？', status: '待问医生', is_private: false }
      ],
      reports: [
        { title: '血浆游离甲氧基肾上腺素谱报告', date: '2026-10-15', type: '生化检验', status: '已归档', source: '本院检验科' },
        { title: '肾上腺增强 CT 与 68Ga-DOTATATE PET/CT', date: '2026-10-26', type: '影像/核医学', status: '已归档', source: '核医学科' },
        { title: '术前卧立位血压与心率居家监测表', date: '2026-11-25', type: '体征台账', status: '持续更新', source: '患者自测' }
      ],
      mind: [
        { id: 'ma-1', kind: 'feel', role: '患者', date: '2026-11-20', text: '刚开始吃酚苄明时鼻子有点堵、站起来轻微发晕，知道这是药物起效和需要多喝水后安心多了。', is_private: false },
        { id: 'ma-2', kind: 'burden', role: '照护者（家属）', date: '2026-11-23', text: '每天早晚帮她量卧位和立位血压心率，把曲线画出来带给内分泌科医生看，沟通效率高了很多。', is_private: false }
      ],
      savedTrials: []
    },
    'ppgl-b': {
      profileKey: 'ppgl-b',
      name: '周先生',
      tag: '41岁 · SDHB 相关腹膜后副神经节瘤术后长期核医学随访期',
      is_demo: 1,
      createdOn: '2023-06-12',
      meta: {
        stageLabel: '41岁 · SDHB 术后终身随访第 3 年',
        subtypeNote: 'Cluster 1（SDHB c.689G>A）· 术后生化持续缓解 · 年度核医学复查',
        conditionNote: '腹膜后副神经节瘤术后（携带胚系 SDHB 致病性变异）',
        pathologyConfirmed: '已确认腹膜后副神经节瘤切除术后病理（2023-06）',
        genomicStatus: 'SDHB 胚系杂合致病性变异（Cluster 1 假缺氧通路）',
        preferInterventional: false
      },
      actionPlan: [
        '按 ESE 术后指南每年复查血浆游离 NMN、MN 及 3-MT（重点关注 NMN 与 3-MT 趋势）。',
        '每 1–2 年定期行 68Ga-DOTATATE PET/CT 或全身 MRI（低辐射优选）排查隐匿性或转移性病灶。',
        '提醒直系亲属（子女及同胞）前往遗传咨询门诊评估 SDHB 级联基因筛查。'
      ],
      workups: [
        { id: 'w-b1', date: '2023-06-18', category: '术后病理', title: '腹膜后副神经节瘤根治术病理', status: '已确认', result: '肿瘤大小 5.1 cm，包膜完整切缘阴性，CgA(+)、Syn(+)、S-100 支持细胞(+)', source: '本院病理科' },
        { id: 'w-b2', date: '2023-07-10', category: '胚系基因簇', title: 'SDHB 胚系致病性变异检测', status: '已确认', result: 'Cluster 1（假缺氧通路）：SDHB 外显子 7 杂合致病性变异，已启动家系随访', source: '遗传医学中心' },
        { id: 'w-b3', date: '2026-09-18', category: '核医学显像', title: '年度 68Ga-DOTATATE PET/CT 复查', status: '已确认', result: '腹膜后术区未见异常高代谢/高表达复发灶，全身骨及淋巴结未见明确转移', source: '核医学科' }
      ],
      labs: [
        { id: 'lb-1', code: 'plasma_nmn', value: 6.40, unit: 'nmol/L', date: '2023-05-20', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.90', source: '术前基线' },
        { id: 'lb-2', code: 'plasma_nmn', value: 0.62, unit: 'nmol/L', date: '2023-08-05', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.90', source: '术后 6 周' },
        { id: 'lb-3', code: 'plasma_nmn', value: 0.58, unit: 'nmol/L', date: '2024-08-12', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.90', source: '术后 1 年' },
        { id: 'lb-4', code: 'plasma_nmn', value: 0.65, unit: 'nmol/L', date: '2025-09-03', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.90', source: '术后 2 年' },
        { id: 'lb-5', code: 'plasma_nmn', value: 0.61, unit: 'nmol/L', date: '2026-09-15', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.90', source: '术后 3 年' },
        { id: 'lb-6', code: 'plasma_3mt', value: 0.42, unit: 'nmol/L', date: '2023-05-20', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.18', source: '术前基线' },
        { id: 'lb-7', code: 'plasma_3mt', value: 0.09, unit: 'nmol/L', date: '2024-08-12', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.18', source: '术后 1 年' },
        { id: 'lb-8', code: 'plasma_3mt', value: 0.10, unit: 'nmol/L', date: '2026-09-15', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.18', source: '术后 3 年' },
        { id: 'lb-9', code: 'plasma_mn', value: 0.24, unit: 'nmol/L', date: '2026-09-15', org: '本院检验科', method: 'LC-MS/MS', refRange: '< 0.50', source: '术后 3 年' },
        { id: 'lb-10', code: 'supine_sbp', value: 118, unit: 'mmHg', date: '2026-09-15', org: '门诊测量', method: '标准袖带', refRange: '< 130', source: '随访稳定' },
        { id: 'lb-11', code: 'standing_sbp', value: 114, unit: 'mmHg', date: '2026-09-15', org: '门诊测量', method: '标准袖带', refRange: '> 90', source: '随访稳定' },
        { id: 'lb-12', code: 'standing_hr', value: 76, unit: 'bpm', date: '2026-09-15', org: '门诊测量', method: '心率监测', refRange: '< 110', source: '随访稳定' },
        { id: 'lb-13', code: 'fasting_glucose', value: 5.2, unit: 'mmol/L', date: '2026-09-15', org: '本院检验科', method: '静脉血', refRange: '3.9-6.1', source: '随访复查' },
        { id: 'lb-14', code: 'hct', value: 41.8, unit: '%', date: '2026-09-15', org: '本院检验科', method: '血常规', refRange: '36-45', source: '随访复查' }
      ],
      treatments: [
        {
          id: 'tb-1', kind: 'systemic', date: '2023-06-01', endDate: '2023-06-17',
          title: '术前多沙唑嗪 α 阻滞与扩容准备',
          category: '术前药物准备', org: '内分泌科', status: '已完成',
          detail: '术前 16 天使用多沙唑嗪逐渐滴定至 8mg/d 并充分水化，未单用 β 阻滞剂，围手术期血压平稳。'
        },
        {
          id: 'tb-2', kind: 'biopsy', date: '2023-06-18', endDate: '2023-06-18',
          title: '腹膜后副神经节瘤完整切除术',
          category: '外科手术', org: '血管/腹膜后外科', status: '已完成',
          detail: '完整切除 5.1 cm 肿瘤，术后 6 周血浆 NMN 由 6.40 nmol/L 降至 0.62 nmol/L。'
        },
        {
          id: 'tb-3', kind: 'systemic', date: '2023-08-05', endDate: '2026-11-26',
          title: 'SDHB 相关术后终身年度生化 + 核医学随访',
          category: '长期随访', org: '内分泌/核医学 MDT', status: '进行中',
          detail: '连续 3 年 NMN 与 3-MT 均维持正常区间，2026 年 68Ga-DOTATATE PET/CT 未见复发或转移病灶。'
        }
      ],
      questions: [
        { id: 'qb-1', date: '2026-09-20', text: '连续三年 68Ga-DOTATATE 阴性且 NMN/3-MT 正常，明年是否可交替采用全身 MRI 以减少累积辐射？', status: '待问医生', is_private: false },
        { id: 'qb-2', date: '2026-10-10', text: '孩子今年满 10 岁，何时安排 SDHB 胚系基因级联检测与首次生化/MRI 筛查较合适？', status: '待问医生', is_private: false }
      ],
      reports: [
        { title: '腹膜后副神经节瘤术后病理报告', date: '2023-06-25', type: '病理报告', status: '已归档', source: '病理科' },
        { title: 'SDHB 胚系基因检测与遗传咨询记录', date: '2023-07-10', type: '基因报告', status: '已归档', source: '遗传中心' },
        { title: '2026 年度 68Ga-DOTATATE PET/CT 随访报告', date: '2026-09-18', type: '核医学显像', status: '已归档', source: '核医学科' }
      ],
      mind: [
        { id: 'mb-1', kind: 'feel', role: '患者', date: '2026-09-20', text: '虽然因为 SDHB 基因需要终身复查，但每年看到 NMN 和 PET/CT 报告稳稳的，心里就有底了。', is_private: false }
      ],
      savedTrials: []
    }
  };

  global.DEMO_DATA = {
    APP_INFO: APP_INFO,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    FICTIONAL_TRIALS: FICTIONAL_TRIALS,
    REAL_SAMPLE_TRIALS: REAL_SAMPLE_TRIALS,
    SNAPSHOT_META: SNAPSHOT_META,
    PROFILES: PROFILES,
    clone: clone
  };
})(typeof window !== 'undefined' ? window : globalThis);
