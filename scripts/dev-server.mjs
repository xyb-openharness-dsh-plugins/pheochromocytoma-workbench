#!/usr/bin/env node
import { createServer } from 'node:http';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Workbench, ENTRY_KINDS } from '../dsh/workbench.js';
import { createRequestHandler, DEFAULT_PUBLIC_DIR } from '../dsh/server.js';
import { version as VERSION, displayVersion as DISPLAY_VERSION, build as BUILD_DATE } from '../lib/version.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT || 4173);
const DATA_ROOT = process.env.WORKBENCH_ROOT || join(ROOT, '.tmp-dev-data');

const wb = new Workbench({ root: DATA_ROOT });
export const services = {
  version: VERSION,
  displayVersion: DISPLAY_VERSION,
  buildDate: BUILD_DATE,
  capabilities: ['bootstrap', 'health', 'write', 'data-root', 'trials', 'mineru'],
  kinds: ENTRY_KINDS,
  bootstrap: () => wb.bootstrap(),
  trialMatch: (kw) => wb.trialMatch(kw),
  listProfiles: () => wb.listProfiles(),
  createProfile: (input) => wb.createProfile(input),
  addEntry: (pk, kind, data) => wb.addEntry(pk, kind, data),
  setPrivacy: (pk, kind, id, priv) => wb.setPrivacy(pk, kind, id, priv),
  getDataDir: () => wb.getDataDir(),
  setDataDir: (dir) => wb.setDataDir(dir),
  exportProfile: (pk) => wb.exportProfile(pk),
  mineruStatus: () => wb.mineruStatus(),
  saveMineruToken: (tok) => wb.saveMineruToken(tok),
  mineruImport: (input) => wb.mineruImport(input),
  mineruExtractLocal: (input) => wb.mineruExtractLocal(input),
  mineruCloudExtract: (input) => wb.mineruCloudExtract(input),
  mineruVerify: (input) => wb.mineruVerify(input)
};

const handler = createRequestHandler(wb, { publicDir: DEFAULT_PUBLIC_DIR, version: VERSION, apiBase: '' });
const server = createServer(handler);
server.listen(PORT, '127.0.0.1', () => {
  console.log(`[PheoPal dev-server] http://127.0.0.1:${PORT}/ (root=${DATA_ROOT})`);
});
