import { describe, expect, it } from 'vitest';
import { GUIDANCE, GUIDANCE_MAP, MED_SAFETY_SOURCES } from '../src/data/guidance';
import { parseSource } from '../src/components/SourceItem';

describe('医疗数据来源与可访问性核查 (Medical Sources & Direct URL Verification)', () => {
  it('parseSource 正确解析标题与 URL', () => {
    const raw = 'JOSPT Clinical Practice Guideline: Neck Pain (Blanpied et al., 2017) https://www.jospt.org/doi/10.2519/jospt.2017.0302';
    const parsed = parseSource(raw);
    expect(parsed.url).toBe('https://www.jospt.org/doi/10.2519/jospt.2017.0302');
    expect(parsed.title).toBe('JOSPT Clinical Practice Guideline: Neck Pain (Blanpied et al., 2017)');

    const plain = 'Simons DG, Travell JG. Myofascial Pain and Dysfunction (1999)';
    const plainParsed = parseSource(plain);
    expect(plainParsed.url).toBeUndefined();
    expect(plainParsed.title).toBe(plain);
  });

  it('所有部位指南的依据来源（sources）均已标注且包含可直接打开原文的 https 官方链接', () => {
    for (const group of GUIDANCE) {
      expect(group.sources.length, `分组 ${group.id} 来源数量`).toBeGreaterThanOrEqual(2);
      for (const s of group.sources) {
        const { url, title } = parseSource(s);
        expect(url, `分组 ${group.id} 的来源 "${s}" 缺少可直接访问的 URL`).toBeDefined();
        expect(url!.startsWith('https://'), `URL "${url}" 必须是安全合规的 https 协议`).toBe(true);
        expect(title.length, `来源标题 "${title}" 不能为空`).toBeGreaterThan(5);
      }
    }
  });

  it('各部位临床实践指南链接覆盖权威医学学术机构与监管机构', () => {
    const allSources = GUIDANCE.flatMap(g => g.sources);
    const combined = allSources.join(' ');

    // 权威机构域名验证
    expect(combined).toContain('https://www.jospt.org/');
    expect(combined).toContain('https://www.nice.org.uk/');
    // NICE CKS 仅限英国 IP 访问（2026-10-20 核实），已改用全球可访问的 NHS 页面
    expect(combined).not.toContain('https://cks.nice.org.uk/');
    expect(combined).toContain('https://www.nhs.uk/');
    expect(combined).toContain('https://pubmed.ncbi.nlm.nih.gov/');
    expect(combined).toContain('https://www.bmj.com/');
    expect(combined).toContain('https://bjsm.bmj.com/');
    expect(combined).toContain('https://www.ahajournals.org/');
    expect(combined).toContain('https://www.acpjournals.org/');
    expect(combined).toContain('https://www.who.int/');
    expect(combined).toContain('https://www.aaos.org/');
    expect(combined).toContain('https://doi.org/');
  });

  it('用药安全模块配备官方权威药监警示与指南来源（FDA, MHRA, NHS）', () => {
    expect(MED_SAFETY_SOURCES.length).toBeGreaterThanOrEqual(3);
    for (const s of MED_SAFETY_SOURCES) {
      const { url, title } = parseSource(s);
      expect(url).toBeDefined();
      expect(url!.startsWith('https://')).toBe(true);
      expect(title.length).toBeGreaterThan(5);
    }
    const combined = MED_SAFETY_SOURCES.join(' ');
    expect(combined).toContain('fda.gov');
    expect(combined).toContain('gov.uk');
    expect(combined).toContain('nhsinform.scot');
  });

  it('特定重点循证断言的来源映射准确无误', () => {
    // 腕管综合征 2024 AAOS 指南
    expect(GUIDANCE_MAP.elbowHand.sources.some(s => s.includes('AAOS') && s.includes('2024') && s.includes('https://www.aaos.org/'))).toBe(true);
    // 跟腱中段 2024 JOSPT 指南
    expect(GUIDANCE_MAP.legFoot.sources.some(s => s.includes('Midportion Achilles') && s.includes('2024') && s.includes('https://www.jospt.org/'))).toBe(true);
    // 臀肌腱病 LEAP 试验 BMJ 原文
    expect(GUIDANCE_MAP.hipThigh.sources.some(s => s.includes('LEAP') && s.includes('https://www.bmj.com/content/361/bmj.k1662'))).toBe(true);
    // 软组织损伤 PEACE & LOVE 原则 BJSM 原文
    expect(GUIDANCE_MAP.knee.sources.some(s => s.includes('PEACE and LOVE') && s.includes('https://bjsm.bmj.com/'))).toBe(true);
    // 渥太华踝关节规则
    expect(GUIDANCE_MAP.legFoot.sources.some(s => s.includes('Ottawa Ankle Rules') && s.includes('https://pubmed.ncbi.nlm.nih.gov/'))).toBe(true);
  });

  // 2026-10-17 Claude 复核：逐条经 Crossref / PubMed 核对，锁定正确标识符，防止链接指向错误文献
  it('来源链接的 DOI / PMID 与所引文献一致（经 Crossref / PubMed 核对）', () => {
    const has = (id: string, needle: string, url: string) =>
      expect(GUIDANCE_MAP[id].sources.some(s => s.includes(needle) && s.includes(url)), `${id}: ${needle} → ${url}`).toBe(true);
    has('headNeck', 'Neck Pain', 'jospt.2017.0302');
    has('headNeck', 'EFNS', 'pubmed.ncbi.nlm.nih.gov/20482606/');
    has('shoulderArm', 'Kulkarni', '10.1177/1758573215576456');
    has('shoulderArm', 'Lewis J', 'pubmed.ncbi.nlm.nih.gov/27083390/');
    has('elbowHand', 'Lateral Elbow Pain', 'jospt.2022.0302'); // 0301 = 腘绳肌拉伤 CPG
    has('elbowHand', 'Coombes', '10.1001/jama.2013.129');
    has('chestAbdomen', 'Chest Pain', '10.1161/CIR.0000000000001029');
    has('back', 'ACP', '10.7326/M16-2367');
    has('back', 'Foster', '10.1016/S0140-6736(18)30489-6');
    has('hipThigh', 'Doha', 'bjsm.bmj.com/content/49/12/768');
    has('hipThigh', 'Hölmich', 'pubmed.ncbi.nlm.nih.gov/9989713/');
    has('knee', 'Patellofemoral Pain', 'jospt.2019.0302'); // 0301 = 腕管综合征 CPG
    has('knee', 'physical interventions', '10.1136/bjsports-2016-096268'); // part 2，非 part 1
    has('knee', 'PEACE and LOVE', 'bjsm.bmj.com/content/54/2/72');
    has('legFoot', 'Plantar Fasciitis', 'jospt.2023.0303');
    has('legFoot', 'Lateral Ankle', 'jospt.2021.0302');
    has('legFoot', 'Ottawa', 'pubmed.ncbi.nlm.nih.gov/1554175/');
  });
});
