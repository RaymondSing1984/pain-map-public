// Candidate-report checker; uses the same normalization and NCBI endpoints as scripts/verify-evidence.ts.
// Does not import or modify production evidence. Run: node audits/detail-map-2026-10-22/verify-codex-sources.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const base = new URL('./', import.meta.url);
const rows = JSON.parse(readFileSync(new URL('codex-source-candidates.json', base), 'utf8'));
const implementation = readFileSync(new URL('../../scripts/verify-evidence.ts', base), 'utf8');
const start = implementation.indexOf('const decode =');
const end = implementation.indexOf('// NCBI 未带 API key');
const normalization = implementation.slice(start, end).replaceAll('export ', '').replaceAll(': string', '');
const { norm, htmlToText } = new Function(normalization + '\nreturn {norm, htmlToText};')();
const cache = new Map();
const results = [];
for (const row of rows) {
  const pmid = row.url.match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/)?.[1];
  const pmc = row.url.match(/\/(PMC\d+)\/?$/)?.[1];
  const fetchUrl = pmid ? `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${pmid}&rettype=abstract&retmode=text` : pmc ? `https://www.ebi.ac.uk/europepmc/webservices/rest/${pmc}/fullTextXML` : row.url;
  if (!cache.has(fetchUrl)) {
    try {
      const response = await fetch(fetchUrl, {signal: AbortSignal.timeout(25000), headers: {'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'en'}});
      const body = await response.text();
      cache.set(fetchUrl, {status: response.status, text: norm(pmid ? body : htmlToText(body))});
    } catch (error) { cache.set(fetchUrl, {status: 0, text: '', error: String(error)}); }
  }
  const page = cache.get(fetchUrl);
  const result = page.status !== 200 ? 'blocked' : page.text.includes(norm(row.quote)) ? 'ok' : 'fail';
  results.push({...row, fetchUrl, status: page.status, result, error: page.error});
  console.log(`${row.id}: ${result} (HTTP ${page.status})`);
}
writeFileSync(new URL('codex-source-verification.json', base), JSON.stringify({checkedAt: new Date().toISOString(), method: 'Repository normalization; exact quote match; section labels manually reviewed', results}, null, 2) + '\n');
if (results.some(row => row.result !== 'ok')) process.exitCode = 1;
