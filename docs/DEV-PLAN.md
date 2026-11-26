# 开发计划（DEV-PLAN）

## 里程碑规划（M0–M6）

1. **M0 初始化**：工程骨架生成、领单查重（`xyb-openharness-dsh-plugins/.github#166`）、配置 `package.json` 与 `project.config.json`。
2. **M1 医学调研与需求基线**：完成 `README.md` 疾病概要四段、`SPEC.md`、`DEV-REQUIREMENTS*.md`、`CLINICAL-DATA.md`、`PATIENT-FLOW.md`、`SCENARIOS.md`、`INTERACTION-DESIGN.md`、`USER-RESEARCH.md`、`HVT-REVIEW.md`、`DIFF-MATRIX.md` 及 G1 自动签认。
3. **M2 精致交互原型（`prototypes/v0.2/`）**：两栏经典布局、8 项 3D 翻转指标卡、Fritsch-Carlson 一图秀趋势图（含内置 `placedLabels` 防碰撞与独立 α 阻滞/手术泳道）、32 号折叠卡治疗路径、疾病概要整页四段（`primer-data.js` / `primer.js` / `primer.css`）及两组示例档案（`ppgl-a` 术前准备期、`ppgl-b` `SDHB` 术后终身随访期）。
4. **M3 数据模型与冻结契约**：创建 `schema/0001_initial.sql`（17 张规范表，零判读列）、计算 sha256 写入 `schema/freeze-contract.md` 并完成 G3 自动签认。
5. **M4 临床试验真实快照**：编写并运行 `scripts/fetch-pheochromocytoma-trials-2026.mjs`，调用 `unified-trial-mcp` 生成 `research/pheochromocytoma/` 四件套并跑通一致性校验。
6. **M5 全栈后端与单元测试**：实现 `dsh/` 服务、`lib/client.js`、`src/client.js`（14 项自定义 AI 面板契约）、MinerU 六部件与 32MB 413 守卫、完整单测 `test/*.test.mjs` 并确保 `build` / `check` / `test` / `audit` 全绿。
7. **M6 探针、截图与装机发布**：Playwright 实渲探针（8/8 路由 + 390px 0 溢出 + 疾病概要探针）、截取 4 张实渲图并人工审阅、`npm pack` 装机至 DSH Desktop web profile、提交并推送至 `origin main`。
