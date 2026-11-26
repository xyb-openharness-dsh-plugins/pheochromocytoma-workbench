/* 35 号 · 临床试验展示层粗筛纯函数（小铬宝 · 嗜铬细胞瘤/副神经节瘤 PPGL）
 * 规则：
 * 1. 可被 Node new Function 直接加载（无 ESM import/export 语法）；
 * 2. 仅从患者已确认档案字段与试验快照真实字段（title/studyType）对照；
 * 3. 待确认字段按 0 计（不送分），可对照项 < 2 不给百分数（返回 pct: null）；
 * 4. 证据链三态（match / mismatch / unknown），mismatch(✕) 与 unknown(?) 排在前面。
 */
(function (global) {
  'use strict';

  var PPGL_TITLE_RE = /(pheochromocytoma|paraganglioma|ppgl|sdhb|sdhd|vhl|hif-?2|belzutifan|dotatate|mibg|neuroendocrine|嗜铬细胞瘤|副神经节瘤)/i;
  var STRICT_PPGL_RE = /(pheochromocytoma|paraganglioma|ppgl|嗜铬细胞瘤|副神经节瘤)/i;
  var INTERVENTIONAL_RE = /interventional|干预/i;
  var OBSERVATIONAL_RE = /observational|观察/i;

  function normText(v) {
    return String(v == null ? '' : v).trim();
  }

  function statusRank(s) {
    if (s === 'mismatch') return 0;
    if (s === 'unknown') return 1;
    return 2;
  }

  function matchTrial(profileFacts, trial) {
    var facts = profileFacts && typeof profileFacts === 'object' ? profileFacts : {};
    var title = normText(trial && trial.title);
    var studyType = normText(trial && trial.studyType);
    var evidence = [];

    // 1. 疾病范围对照
    var conditionNote = normText(facts.conditionNote);
    if (!conditionNote) {
      evidence.push({
        label: '疾病范围对照',
        status: 'unknown',
        patientValue: '档案未填写已确认病理/影像记录',
        requirement: title || '研究标题未标明',
        source: '档案基础字段 · 待确认'
      });
    } else if (STRICT_PPGL_RE.test(title) || (PPGL_TITLE_RE.test(title) && /嗜铬|副神经节|PPGL|Pheochromocytoma|Paraganglioma|SDHB|SDHD/i.test(conditionNote))) {
      evidence.push({
        label: '疾病范围对照',
        status: 'match',
        patientValue: conditionNote,
        requirement: '标题命中 PPGL / 神经内分泌肿瘤研究范围',
        source: '已确认临床记录'
      });
    } else {
      evidence.push({
        label: '疾病范围对照',
        status: 'mismatch',
        patientValue: conditionNote,
        requirement: title ? ('标题「' + title.slice(0, 48) + '」未见 PPGL 相关关键词') : '研究标题缺失',
        source: '已确认临床记录'
      });
    }

    // 2. 研究类型对照
    var preferInterventional = facts.preferInterventional;
    if (preferInterventional === undefined || preferInterventional === null || !studyType) {
      evidence.push({
        label: '研究类型对照',
        status: 'unknown',
        patientValue: preferInterventional == null ? '未设定是否优先干预性研究' : String(preferInterventional),
        requirement: studyType || '研究类型字段缺失（条目无法结构化）',
        source: '患者偏好 / 快照 studyType'
      });
    } else if ((preferInterventional && INTERVENTIONAL_RE.test(studyType)) || (!preferInterventional && OBSERVATIONAL_RE.test(studyType))) {
      evidence.push({
        label: '研究类型对照',
        status: 'match',
        patientValue: preferInterventional ? '关注干预性治疗研究' : '关注观察性/随访研究',
        requirement: studyType,
        source: '快照 studyType'
      });
    } else {
      evidence.push({
        label: '研究类型对照',
        status: 'mismatch',
        patientValue: preferInterventional ? '关注干预性治疗研究' : '关注观察性/随访研究',
        requirement: studyType,
        source: '快照 studyType'
      });
    }

    // 3. 病理/生化已确认状态对照
    var pathologyConfirmed = normText(facts.pathologyConfirmed);
    if (!pathologyConfirmed) {
      evidence.push({
        label: '生化与病理记录',
        status: 'unknown',
        patientValue: '待确认（尚未登记已确认病理或代谢谱依据）',
        requirement: '临床研究通常要求明确的组织学或影像/生化证据',
        source: '溯源与检查记录 · 待确认'
      });
    } else if (/已确认|嗜铬|副神经节|PPGL|神经内分泌|手术/.test(pathologyConfirmed)) {
      evidence.push({
        label: '生化与病理记录',
        status: 'match',
        patientValue: pathologyConfirmed,
        requirement: '具备已确认病理或影像生化依据（具体亚型以方案为准）',
        source: '溯源与检查记录'
      });
    } else {
      evidence.push({
        label: '生化与病理记录',
        status: 'mismatch',
        patientValue: pathologyConfirmed,
        requirement: '需明确 PPGL 相关依据',
        source: '溯源与检查记录'
      });
    }

    // 4. 分子/基因簇检测信息对照
    var genomicStatus = normText(facts.genomicStatus);
    if (!genomicStatus) {
      evidence.push({
        label: '基因簇检测',
        status: 'unknown',
        patientValue: '待确认（未登记 SDHB/SDHD/VHL/RET 等胚系基因结果）',
        requirement: '部分 PPGL 靶向研究按 Cluster 1/2 或 SDHx 状态分层',
        source: '基因簇台账 · 待确认'
      });
    } else if (/SDHB|SDHD|SDHC|VHL|RET|NF1|已完成|已确认|Cluster/i.test(genomicStatus)) {
      evidence.push({
        label: '基因簇检测',
        status: 'match',
        patientValue: genomicStatus,
        requirement: '具备基因簇检测记录供入组初筛核对',
        source: '基因簇台账'
      });
    } else {
      evidence.push({
        label: '基因簇检测',
        status: 'unknown',
        patientValue: genomicStatus,
        requirement: '需人工核对具体基因突变入排标准',
        source: '基因簇台账'
      });
    }

    var matched = 0;
    var comparable = 0;
    var unknownCount = 0;
    for (var i = 0; i < evidence.length; i++) {
      if (evidence[i].status === 'match') {
        matched++;
        comparable++;
      } else if (evidence[i].status === 'mismatch') {
        comparable++;
      } else {
        unknownCount++;
      }
    }

    evidence.sort(function (a, b) {
      return statusRank(a.status) - statusRank(b.status);
    });

    var pct = comparable < 2 ? null : Math.round((matched / comparable) * 100);
    var tier = 'insufficient';
    var tierLabel = '待补充';
    if (pct !== null) {
      if (pct >= 75) { tier = 'high'; tierLabel = '字段都对得上'; }
      else if (pct >= 50) { tier = 'medium'; tierLabel = '部分对得上'; }
      else { tier = 'low'; tierLabel = '仅少量对得上'; }
    }

    return {
      pct: pct,
      matched: matched,
      comparable: comparable,
      unknownCount: unknownCount,
      tier: tier,
      tierLabel: tierLabel,
      denomText: matched + ' / ' + comparable + ' 项对得上 · ' + unknownCount + ' 项待确认',
      evidence: evidence,
      disclaimer: '不是入组资格：仅按已登记字段粗筛，未核对完整入排标准，需问你的医生并核对官方登记原文。'
    };
  }

  global.TrialMatch = {
    matchTrial: matchTrial
  };
})(typeof window !== 'undefined' ? window : globalThis);
