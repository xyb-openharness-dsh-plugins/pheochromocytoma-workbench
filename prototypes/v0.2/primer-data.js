/* 36 号 · 疾病概要数据（小铬宝 · 嗜铬细胞瘤/副神经节瘤 PPGL） */
(function (global) {
  'use strict';

  global.DISEASE_PRIMER = {
    title: '嗜铬细胞瘤与副神经节瘤（Pheochromocytoma and Paraganglioma, PPGL）',
    subtitle: '第 ② 层患者向解释 · 不构成诊断或治疗选择 · 具体方案请以主诊医生与 MDT 评估为准',
    disclaimer: '本页仅用于帮助患者与家属理解公开医学指南与就诊沟通背景；「选哪个方案 / 何时停药或手术」固定出口：这一句需要问你的医生。',
    sections: [
      {
        id: 'definition',
        title: '定义',
        intro: '嗜铬细胞瘤与副神经节瘤（PPGL）是一类起源于肾上腺髓质（嗜铬细胞瘤，约占 80%–85%）或肾上腺外自主神经节（副神经节瘤，约占 15%–20%）的罕见神经内分泌肿瘤。',
        points: [
          '分泌功能型肿瘤常阵发性或持续性释放过量儿茶酚胺，引起难治性或阵发性高血压、心悸、头痛、大汗及空腹血糖升高；部分头颈部副神经节瘤可表现为无分泌功能占位。',
          '约 35%–40% 的 PPGL 患者携带胚系致病性基因变异，主要分为 Cluster 1（假缺氧通路：SDHB/SDHD/SDHC/SDHA/VHL/FH/EPAS1）与 Cluster 2（激酶通路：RET/NF1/TMEM127/MAX）。',
          '本工作台仅记录已确认的代谢物化验、卧立位血压心率、用药滴定、基因位点与核医学影像事实，不替代内分泌科、泌尿外科或遗传咨询诊断。'
        ],
        sources: [
          {
            org: 'Orphanet',
            doc: 'Pheochromocytoma (ORPHA:276621) / Paraganglioma (ORPHA:29072)',
            version: '官方罕见病目录条目',
            url: 'https://www.orpha.net/en/disease/detail/276621',
            entry: true,
            kind: 'hub',
            note: 'Orphanet 公开罕见病知识库条目'
          },
          {
            org: 'NCI PDQ',
            doc: 'Pheochromocytoma and Paraganglioma Treatment (PDQ) – Patient Version',
            version: 'NCI 官方患者版概览',
            url: 'https://www.cancer.gov/types/pheochromocytoma/patient/pheochromocytoma-treatment-pdq',
            entry: true,
            kind: 'hub',
            note: '美国国家癌症研究所公开权威科普入口'
          }
        ]
      },
      {
        id: 'evidence',
        title: '医学资料规范和指南情况',
        intro: '国际内分泌学会（Endocrine Society）、欧洲内分泌学会（ESE）、ESMO 与 NCCN 均已发布 PPGL 专项临床实践指南，明确生化筛查、功能影像、基因检测与围手术期安全标准。',
        points: [
          '生化筛查金标准：优先检测血浆游离甲氧基肾上腺素（MN）、去甲变肾上腺素（NMN）及 3-甲氧基酪胺（3-MT），或 24 小时尿分馏甲氧基肾上腺素类物质。',
          '围手术期安全红线：指南一致强调术前需提前 7–14 天启动足量 α 受体阻滞剂（酚苄明或多沙唑嗪）并高钠水化扩容；在未充分 α 受体阻滞前，严禁单独使用 β 受体阻滞剂，以防诱发致死性高血压危象。',
          '基因检测与终身随访：所有 PPGL 患者均建议考虑胚系基因检测；携带 SDHB 等高危变异或转移性病变者需依据 ESE 指南进行终身生化与核医学（如 68Ga-DOTATATE PET/CT）随访。'
        ],
        sources: [
          {
            org: 'Endocrine Society / PubMed',
            doc: 'Pheochromocytoma and Paraganglioma: An Endocrine Society Clinical Practice Guideline (PMID 24893135)',
            version: '2014 · PMID 24893135',
            url: 'https://pubmed.ncbi.nlm.nih.gov/24893135/',
            original: true,
            kind: 'fulltext',
            note: 'PubMed 官方题录与摘要页'
          },
          {
            org: 'ESE / PubMed',
            doc: 'European Society of Endocrinology Clinical Practice Guideline for long-term follow-up of patients operated on for a phaeochromocytoma or a paraganglioma (PMID 27207784)',
            version: '2016 · PMID 27207784',
            url: 'https://pubmed.ncbi.nlm.nih.gov/27207784/',
            original: true,
            kind: 'fulltext',
            note: 'ESE 术后长期随访官方指南题录'
          }
        ]
      },
      {
        id: 'landscape',
        title: '目前治疗全景概要',
        ordering: {
          mode: 'source-order',
          sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/32861807/',
          rationale: '按围手术期药物准备、外科完整切除、不可切除/转移性核素与系统治疗的国际指南标准顺序列出，不作方案优劣排序'
        },
        intro: 'PPGL 的规范治疗高度依赖多学科团队（内分泌、泌尿/血管外科、麻醉、核医学与遗传学）协作，核心围绕「安全降压扩容 → 完整手术切除 → 术后终身监测」。',
        points: [
          '术前药物准备与双轨监测：使用酚苄明（phenoxybenzamine）或多沙唑嗪（doxazosin）进行 α 受体阻滞，联合高钠饮食与充分水化，连续记录卧位收缩压、立位收缩压、立位心率与血细胞比容（HCT）变化；仅在充分 α 阻滞后如仍有心动过速才遵医嘱加用 β 受体阻滞剂。',
          '手术切除：局限期嗜铬细胞瘤通常首选微创腹腔镜或后腹腔镜肾上腺切除术；双侧病变或特定遗传综合征可由外科评估保留皮质手术方案。',
          '转移性或不可切除 PPGL：公开路径包括 131I-MIBG 靶向核素治疗、肽受体放射性核素治疗（PRRT，如 177Lu-DOTATATE）、CVD 方案化疗或抗血管生成靶向药（如舒尼替尼）。以上全景仅列公开医学路径，不代表任何一项适合你，具体「是否适用某种方案」，这一句需要问你的医生。'
        ],
        table: {
          head: ['管理阶段', '公开指南常见路径（不替代个体化医嘱）'],
          rows: [
            ['术前准备（7–14天）', 'α 受体阻滞剂（酚苄明/多沙唑嗪）+ 高钠水化扩容；严禁未充分 α 阻滞单用 β 阻滞剂'],
            ['根治性手术', '微创腹腔镜/开放手术完整切除，术后 2–6 周复查血浆 NMN/MN/3-MT'],
            ['不可切除/转移性', '131I-MIBG、177Lu-DOTATATE（PRRT）、CVD 化疗或舒尼替尼 / HIF-2α 抑制剂临床研究']
          ]
        },
        sources: [
          {
            org: 'NCCN',
            doc: 'NCCN Guidelines: Neuroendocrine and Adrenal Tumors',
            version: '官方临床指南入口',
            url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1448',
            entry: true,
            kind: 'hub',
            note: '需在 NCCN 官网注册登录后查阅全文'
          },
          {
            org: 'ESMO / PubMed',
            doc: 'Adrenocortical carcinomas and malignant phaeochromocytomas: ESMO-EURACAN Clinical Practice Guidelines (PMID 32861807)',
            version: '2020 · PMID 32861807',
            url: 'https://pubmed.ncbi.nlm.nih.gov/32861807/',
            original: true,
            kind: 'fulltext',
            note: 'ESMO-EURACAN 指南 PubMed 官方条目'
          }
        ]
      },
      {
        id: 'trend',
        title: '发展趋势',
        intro: '以下仅列已发表或已公开登记的客观临床研究与精准诊疗进展，不作疗效推荐或预后推断。',
        points: [
          '基因簇精准分层：Cluster 1（假缺氧/SDHx/VHL）与 Cluster 2（激酶通路）分型正直接指导核医学示踪剂优选（如 SDHx 相关肿瘤优选 68Ga-DOTATATE PET/CT）及随访强度。',
          'HIF-2α 抑制剂突破：针对假缺氧通路的核心靶点 HIF-2α，口服选择性抑制剂 belzutifan（NCT04924075）在局部晚期或转移性 PPGL 的 II 期临床研究中取得重要进展。',
          '靶向放射性核素（Theranostics）与联合疗法：177Lu-DOTATATE、高比活度 131I-MIBG 及免疫/靶向联合方案正持续在多中心临床试验中评估长期疾病控制与安全性。'
        ],
        sources: [
          {
            org: 'ClinicalTrials.gov',
            doc: 'Belzutifan (MK-6482) in Advanced Pheochromocytoma/Paraganglioma (NCT04924075)',
            version: 'II 期临床研究官方登记页',
            url: 'https://clinicaltrials.gov/study/NCT04924075',
            entry: true,
            kind: 'hub',
            note: 'ClinicalTrials.gov 官方研究登记详情'
          }
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
