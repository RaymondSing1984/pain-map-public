// 联网逐句核对证据摘录：npm run verify:evidence
// 对每条网页引用下载原文页，确认 quote 逐字出现（忽略空白与行内标签），并检查锚点 id 存在。
// PubMed 页面用 NCBI E-utilities 取摘要文本，PMC 全文和 NCBI Bookshelf（StatPearls）用 Europe PMC；有机器人验证的页面只记录、不核对（skipped）；无出处的范围声明单独计为 scope。
// 结果写入 audits/evidence-trace-2026-10-20/verification.json；有失败或访问受阻项时以非零状态退出。
// --browser-queue 导出受阻待办；--browser-results <file> 显式导入正常浏览器的逐条 DOM 核对结果；
// --only / --skip <前缀> 选择范围（全站报告用 --skip detail/，精细地图用 --only detail/ --out ...）。
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { GUIDANCE_EVIDENCE, MED_SAFETY_EVIDENCE, SOURCE_MAP } from '../src/data/evidence';
import { RED_FLAG_EVIDENCE } from '../src/data/redFlagEvidence';
import { EXERCISE_EVIDENCE } from '../src/data/exerciseEvidence';
import { MUSCLE_EVIDENCE, flattenMuscleEvidence } from '../src/data/muscleEvidence';
import { EMERGENCY_NUMBER_EVIDENCE, EXERCISE_RULES_EVIDENCE, NOTE_EVIDENCE } from '../src/data/uiEvidence';
import { REGION_EVIDENCE } from '../src/data/regionEvidence';
import { REGION_MUSCLE_EVIDENCE, REGION_EXERCISE_EVIDENCE } from '../src/data/regionMappingEvidence';
import { DETAIL_EVIDENCE } from '../src/data/detailEvidence';
import type { Citation, WebSource } from '../src/data/types';
import { citationUrl } from '../src/evidenceLink';
import { browserCheckId, browserVerdict, type BrowserPageResult } from './browser-evidence';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';
const OUT_DIR = 'audits/evidence-trace-2026-10-20';
const browserFile = process.argv.indexOf('--browser-results');
const browserPages: BrowserPageResult[] = browserFile < 0 ? [] : JSON.parse(readFileSync(process.argv[browserFile + 1], 'utf8'));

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

// 普通网页：最多 2 个并发，减小对来源站点的负载；网络错误时重试 2 次
let active = 0;
const waiting: (() => void)[] = [];
async function limitedFetch(url: string): Promise<Response> {
  if (active >= 2) await new Promise<void>(r => waiting.push(r));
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
  // NCBI Bookshelf（StatPearls）原页有 reCAPTCHA：读 Europe PMC 的同书镜像，镜像可能比原页更新得慢
  const nbk = src.url.match(/ncbi\.nlm\.nih\.gov\/books\/(NBK\d+)/)?.[1];
  const fetchUrl = pmid
    ? `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${pmid}&rettype=abstract&retmode=text`
    : pmc ? `https://www.ebi.ac.uk/europepmc/webservices/rest/${pmc}/fullTextXML`
    : nbk ? `https://www.ebi.ac.uk/europepmc/webservices/rest/${nbk}/bookXML` : src.url;
  if (!cache.has(fetchUrl)) {
    cache.set(fetchUrl, (async () => {
      let res = pmid ? await ncbiQueued(fetchUrl) : await limitedFetch(fetchUrl);
      // Europe PMC 对个别文章返回 500（如 PMC8128601）：改读 PMC 原文页
      if ((pmc || nbk) && res.status !== 200) res = await limitedFetch(src.url);
      const body = await res.text();
      const ids = new Set([...body.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
      return { text: norm(pmid ? body : htmlToText(body)), ids, status: `HTTP ${res.status}` };
    })());
  }
  return cache.get(fetchUrl)!;
}

interface Row { where: string; source: string; support: string; result: 'ok' | 'fail' | 'blocked' | 'skipped' | 'scope'; detail: string; link?: string; method?: 'browser'; browserCheckedAt?: string }

async function check(where: string, c: Citation): Promise<Row> {
  const base = { where, source: c.source ?? '-', support: c.support };
  if (!c.source) return { ...base, result: 'scope', detail: '本工具的范围声明，无需出处（support=none）' };
  const src = SOURCE_MAP[c.source];
  const link = citationUrl(src, c);
  if (src.access === 'botCheck') return { ...base, result: 'skipped', detail: '页面有机器人验证，未自动核对', link };
  const blocked = (detail: string): Row => {
    const browser = browserVerdict(src, c, browserPages);
    if (browser) return {
      ...base, result: browser.result, link, method: 'browser',
      browserCheckedAt: browser.checkedAt,
      detail: browser.result === 'ok' ? `浏览器 DOM 摘录及锚点匹配；脚本访问：${detail}` : `浏览器 DOM 摘录或锚点未匹配；脚本访问：${detail}`,
    };
    return { ...base, result: 'blocked', detail, link };
  };
  try {
    const page = await load(src);
    if (page.status === 'HTTP 403' || page.status === 'HTTP 401' || page.status === 'HTTP 429') return blocked(page.status);
    if (!page.status.endsWith('200')) return { ...base, result: 'fail', detail: page.status, link };
    if (page.text.includes('Checking your browser') || page.text.includes('reCAPTCHA') || page.text.includes('Cloudflare')) return blocked('reCAPTCHA challenge');
    if (c.quote && !page.text.includes(norm(c.quote))) return { ...base, result: 'fail', detail: `未找到摘录：${c.quote}`, link };
    if (c.anchor && !page.ids.has(c.anchor)) return { ...base, result: 'fail', detail: `未找到锚点 #${c.anchor}`, link };
    return { ...base, result: 'ok', detail: c.quote ? '摘录逐字匹配' : '页面可访问', link };
  } catch (e) {
    return blocked(String(e));
  }
}

async function main() {
  const jobs: { where: string; cite: Citation }[] = [];
  const queue = (where: string, cite: Citation) => jobs.push({ where, cite });
  for (const [group, items] of Object.entries(GUIDANCE_EVIDENCE))
    items.forEach((cites, i) => cites.forEach((c, j) => queue(`guidance/${group}/${i + 1}.${j + 1}`, c)));
  MED_SAFETY_EVIDENCE.forEach((claim, i) => claim.cites.forEach((c, j) => queue(`medSafety/${i + 1}.${j + 1}`, c)));
  for (const [id, cites] of Object.entries(RED_FLAG_EVIDENCE)) cites.forEach((c, j) => queue(`redFlag/${id}/${j + 1}`, c));
  for (const [id, ev] of Object.entries(EXERCISE_EVIDENCE))
    for (const part of ['movement', 'dose', 'caution'] as const)
      (ev[part] ?? []).forEach((c, j) => queue(`exercise/${id}/${part}/${j + 1}`, c));
  for (const [id, ev] of Object.entries(MUSCLE_EVIDENCE))
    for (const [where, c] of flattenMuscleEvidence(id, ev)) queue(where, c);
  EXERCISE_RULES_EVIDENCE.forEach((cites, i) => cites.forEach((c, j) => queue(`exerciseRules/${i + 1}.${j + 1}`, c)));
  EMERGENCY_NUMBER_EVIDENCE.forEach((c, j) => queue(`emergencyNumbers/${j + 1}`, c));
  for (const [k, cites] of Object.entries(NOTE_EVIDENCE)) cites.forEach((c, j) => queue(`note/${k}/${j + 1}`, c));
  for (const [id, cites] of Object.entries(REGION_EVIDENCE)) cites.forEach((c, j) => queue(`region/${id}/notMuscle/${j + 1}`, c));
  for (const [part, evidence] of [['muscles', REGION_MUSCLE_EVIDENCE], ['exercises', REGION_EXERCISE_EVIDENCE]] as const)
    for (const [region, entries] of Object.entries(evidence))
      for (const [id, cites] of Object.entries(entries))
        cites.forEach((c, j) => queue(`region/${region}/${part}/${id}/${j + 1}`, c));
  for (const [key, cites] of Object.entries(DETAIL_EVIDENCE)) cites.forEach((c, j) => queue(`detail/${key}/${j + 1}`, c));
  // --only <前缀> 只核对一部分（例如 detail/），--skip <前缀> 排除一部分（例如全站报告不含精细地图：--skip detail/）。
  // 用了 --only 必须同时给 --out，避免覆盖完整报告；--browser-queue 读取同一份报告。
  const arg = (name: string) => { const i = process.argv.indexOf(name); return i < 0 ? undefined : process.argv[i + 1]; };
  const only = arg('--only');
  const skip = arg('--skip');
  const out = arg('--out');
  if (only && !out) throw new Error('--only 需要同时指定 --out，避免覆盖完整报告');
  const selected = jobs.filter(j => (!only || j.where.startsWith(only)) && (!skip || !j.where.startsWith(skip)));
  const outFile = out ?? `${OUT_DIR}/verification.json`;
  // 使用上次报告生成浏览器待核对清单，不重复请求网站、不改写上次报告。
  if (process.argv.includes('--browser-queue')) {
    const previous: { rows: Row[] } = JSON.parse(readFileSync(outFile, 'utf8'));
    const blockedRows = new Set(previous.rows.filter(r => r.result === 'blocked' || /^HTTP (401|403|429)$/.test(r.detail)).map(r => r.where));
    const pages = new Map<string, { source: string; url: string; checks: { id: string; quote?: string; anchor?: string }[] }>();
    for (const { where, cite } of selected) {
      if (!blockedRows.has(where) || !cite.source) continue;
      const src = SOURCE_MAP[cite.source];
      let page = pages.get(src.id);
      if (!page) pages.set(src.id, page = { source: src.id, url: src.url, checks: [] });
      const id = browserCheckId(src, cite);
      if (!page.checks.some(check => check.id === id)) page.checks.push({ id, quote: cite.quote, anchor: cite.anchor });
    }
    writeFileSync(`${dirname(outFile)}/browser-queue.json`, JSON.stringify([...pages.values()], null, 2) + '\n');
    console.log(`浏览器待核对：${pages.size} 页，${[...pages.values()].reduce((n, p) => n + p.checks.length, 0)} 条不同摘录/锚点。`);
    return;
  }
  const rows = await Promise.all(selected.map(({ where, cite }) => check(where, cite)));
  const count = (r: Row['result']) => rows.filter(x => x.result === r).length;
  const summary = { checkedAt: new Date().toISOString(), total: rows.length, ok: count('ok'), fail: count('fail'), blocked: count('blocked'), skipped: count('skipped'), scope: count('scope'), browser: rows.filter(r => r.method === 'browser').length };
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, JSON.stringify({ summary, rows }, null, 2) + '\n');
  for (const r of rows.filter(x => x.result === 'fail' || x.result === 'blocked')) console.log(`${r.result.toUpperCase()} ${r.where} [${r.source}] ${r.detail}`);
  console.log(summary);
  if (summary.fail || summary.blocked) process.exitCode = 1;
}

main();
