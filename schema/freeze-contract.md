# 数据库结构冻结契约（M3）

- **主迁移脚本**：`schema/0001_initial.sql`
- **表数量**：17 张核心表（`subjects`, `profile_facts`, `metric_groups`, `metric_defs`, `lab_results`, `genetics_panels`, `treatments`, `questions`, `hospitals`, `reports`, `docs`, `mind_entries`, `saved_trials`, `app_setting`, `import_batches`, `import_candidates`, `import_conflicts`）
- **SHA-256**：`4fae0caefee82af8e07357094730b378295ed544b3705076511d0beba18bbacf`
- **冻结日期**：2026-11-26
- **约束**：零判读列（严禁 `diagnosis` / `risk_level` / `eligible` 等列）
