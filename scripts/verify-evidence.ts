// 联网逐句核对证据摘录：npm run verify:evidence
// 对每条网页引用下载原文页，确认 quote 逐字出现（忽略空白与行内标签），并检查锚点 id 存在。
// PubMed 页面用 NCBI E-utilities 取摘要文本，PMC 全文用 Europe PMC；有机器人验证的页面只记录、不核对。
// 结果写入 audits/evidence-trace-2026-10-20/verification.json；有失败项时以非零状态退出。
import { mkdirSync, writeFileSync } from 'node:fs';
import { GUIDANCE_EVIDENCE, MED_SAFETY_EVIDENCE, SOURCE_MAP } from '../src/data/evidence';
import { RED_FLAG_EVIDENCE } from '../src/data/redFlagEvidence';
import { EXERCISE_EVIDENCE } from '../src/data/exerciseEvidence';
import { MUSCLE_EVIDENCE, flattenMuscleEvidence } from '../src/data/muscleEvidence';
import { EMERGENCY_NUMBER_EVIDENCE, EXERCISE_RULES_EVIDENCE, NOTE_EVIDENCE } from '../src/data/uiEvidence';
import { REGION_EVIDENCE } from '../src/data/regionEvidence';
import type { Citation, WebSource } from '../src/data/types';
import { citationUrl } from '../src/evidenceLink';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';
const OUT_DIR = 'audits/evidence-trace-2026-10-20';

const decode = (s: string) =>
  s.replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&rsquo;|&#8217;/g, "'").replace(/&ndash;/g, '–').replace(/&mdash;/g, '—')
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));

/** 近似浏览器渲染文本：去脚本样式；行内标签直接删除，块级标签换成空格 */
export function htmlToText(html: string): string {
  return decode(
    html
      .replace(/<(script|style|noscript)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<\/?(a|span|strong|em|b|i|abbr|sup|sub|small|mark|cite|code)\b[^>]*>/gi, '')
      .replace(/<[^>]+>/g, ' ')
  );
}

export const norm = (s: string) => s.replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();

// NCBI 未带 API key 时限每秒 3 次：串行、间隔 400ms，429 时退避重试
let ncbiChain: Promise<unknown> = Promise.resolve();
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
function ncbiQueued(url: string): Promise<Response> {
  const run = async () => {
    for (let attempt = 0; ; attempt++) {
      await sleep(400);
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (res.status !== 429 || attempt >= 4) return res;
      await sleep(1500 * (attempt + 1));
    }
  };
  const p = ncbiChain.then(run);
  ncbiChain = p.catch(() => undefined);
  return p;
}

// 普通网页：最多 6 个并发，网络错误时重试 2 次
let active = 0;
const waiting: (() => void)[] = [];
async function limitedFetch(url: string): Promise<Response> {
  if (active >= 6) await new Promise<void>(r => waiting.push(r));
  active++;
  try {
    for (let attempt = 0; ; attempt++) {
      try {
        return await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en' } });
      } catch (e) {
        if (attempt >= 2) throw e;
        await sleep(1500 * (attempt + 1));
      }
    }
  } finally {
    active--;
    waiting.shift()?.();
  }
}

const cache = new Map<string, Promise<{ text: string; ids: Set<string>; status: string }>>();

async function load(src: WebSource): Promise<{ text: string; ids: Set<string>; status: string }> {
  const pmid = src.url.match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/)?.[1];
  const pmc = src.url.match(/\/(PMC\d+)\/?$/)?.[1];
  const fetchUrl = pmid
    ? `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${pmid}&rettype=abstract&retmode=text`
    : pmc ? `https://www.ebi.ac.uk/europepmc/webservices/rest/${pmc}/fullTextXML` : src.url;
  if (!cache.has(fetchUrl)) {
    cache.set(fetchUrl, (async () => {
      const res = pmid ? await ncbiQueued(fetchUrl) : await limitedFetch(fetchUrl);
      const body = await res.text();
      const ids = new Set([...body.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
      return { text: norm(pmid ? body : htmlToText(body)), ids, status: `HTTP ${res.status}` };
    })());
  }
  return cache.get(fetchUrl)!;
}

interface Row { where: string; source: string; support: string; result: 'ok' | 'fail' | 'skipped'; detail: string; link?: string }

async function check(where: string, c: Citation): Promise<Row> {
  const base = { where, source: c.source ?? '-', support: c.support };
  if (!c.source) return { ...base, result: 'skipped', detail: '无出处（support=none）' };
  const src = SOURCE_MAP[c.source];
  const link = citationUrl(src, c);
  if (src.access === 'botCheck') return { ...base, result: 'skipped', detail: '页面有机器人验证，未自动核对', link };
  try {
    const page = await load(src);
    if (!page.status.endsWith('200')) return { ...base, result: 'fail', detail: page.status, link };
    if (c.quote && !page.text.includes(norm(c.quote))) return { ...base, result: 'fail', detail: `未找到摘录：${c.quote}`, link };
    if (c.anchor && !page.ids.has(c.anchor)) return { ...base, result: 'fail', detail: `未找到锚点 #${c.anchor}`, link };
    return { ...base, result: 'ok', detail: c.quote ? '摘录逐字匹配' : '页面可访问', link };
  } catch (e) {
    return { ...base, result: 'fail', detail: String(e), link };
  }
}

async function main() {
  const jobs: Promise<Row>[] = [];
  for (const [group, items] of Object.entries(GUIDANCE_EVIDENCE))
    items.forEach((cites, i) => cites.forEach((c, j) => jobs.push(check(`guidance/${group}/${i + 1}.${j + 1}`, c))));
  MED_SAFETY_EVIDENCE.forEach((claim, i) => claim.cites.forEach((c, j) => jobs.push(check(`medSafety/${i + 1}.${j + 1}`, c))));
  for (const [id, cites] of Object.entries(RED_FLAG_EVIDENCE)) cites.forEach((c, j) => jobs.push(check(`redFlag/${id}/${j + 1}`, c)));
  for (const [id, ev] of Object.entries(EXERCISE_EVIDENCE))
    for (const part of ['movement', 'dose', 'caution'] as const)
      (ev[part] ?? []).forEach((c, j) => jobs.push(check(`exercise/${id}/${part}/${j + 1}`, c)));
  for (const [id, ev] of Object.entries(MUSCLE_EVIDENCE))
    for (const [where, c] of flattenMuscleEvidence(id, ev)) jobs.push(check(where, c));
  EXERCISE_RULES_EVIDENCE.forEach((cites, i) => cites.forEach((c, j) => jobs.push(check(`exerciseRules/${i + 1}.${j + 1}`, c))));
  EMERGENCY_NUMBER_EVIDENCE.forEach((c, j) => jobs.push(check(`emergencyNumbers/${j + 1}`, c)));
  for (const [k, cites] of Object.entries(NOTE_EVIDENCE)) cites.forEach((c, j) => jobs.push(check(`note/${k}/${j + 1}`, c)));
  for (const [id, cites] of Object.entries(REGION_EVIDENCE)) cites.forEach((c, j) => jobs.push(check(`region/${id}/notMuscle/${j + 1}`, c)));
  const rows = await Promise.all(jobs);
  const count = (r: Row['result']) => rows.filter(x => x.result === r).length;
  const summary = { checkedAt: new Date().toISOString(), total: rows.length, ok: count('ok'), fail: count('fail'), skipped: count('skipped') };
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(`${OUT_DIR}/verification.json`, JSON.stringify({ summary, rows }, null, 2) + '\n');
  for (const r of rows.filter(x => x.result === 'fail')) console.log(`FAIL ${r.where} [${r.source}] ${r.detail}`);
  console.log(summary);
  if (summary.fail) process.exitCode = 1;
}

main();
