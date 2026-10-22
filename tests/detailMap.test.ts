// 精细地图（膝部）：数据完整性、出处覆盖、ID 冻结、“不排序不诊断”的措辞与行为约束。见 docs/detail-map-design.md 5.1。
import { describe, expect, it } from 'vitest';
import { CONSIDERATIONS, CONSIDERATION_MAP, DETAIL_MAPS, KNEE_MAP, LOW_BACK_MAP, NECK_MAP } from '../src/data/detailMaps';
import { DETAIL_EVIDENCE } from '../src/data/detailEvidence';
import { DETAIL_SHAPES, RADIATION_FIGURES, mirrorAxis, mirrorFor } from '../src/model/detailShapes';
import { REGION_MAP } from '../src/data/regions';
import { RED_FLAG_MAP } from '../src/data/redFlags';
import { FLAG_SHORT } from '../src/data/flagGroups';
import { EXERCISE_MAP } from '../src/data/exercises';
import { DETAIL_ENTRY_REGIONS, DETAIL_UI } from '../src/detail/ui';
import {
  answerKeys, buildChecklist, buildDescription, checklistText, comparisonRows, detailCitationKeys, featureMatches, fillTemplate,
  imagingCitationKeys, orderFlags,
} from '../src/detail/logic';
import { IMAGING_MAP, IMAGING_TERMS } from '../src/data/detailImaging';
import { buildDetailPrompt } from '../src/detail/prompt';
import { snapshotDescription, snapshotImaging } from '../src/detail/snapshot';
import { buildExport, parseImport } from '../src/journal/backup';
import { emptyData, emptyMeta } from '../src/journal/store';
import type { Condition } from '../src/journal/types';
import { LANGS } from '../src/data/types';
import { validateI18n } from './i18nCheck';

const maps = Object.values(DETAIL_MAPS);

/** 375px 宽手机上局部图的缩放：实测图宽 306px，高度上限 60vh（812px 高时约 487px），按 viewBox 等比缩放 */
function phoneScale(viewBox: string): number {
  const [, , w, h] = viewBox.split(/\s+/).map(Number);
  return Math.min(306 / w, (0.6 * 812) / h);
}

/** 把子区域路径展平成点列（只用到绝对坐标的 M / L / C / A / Z；A 只出现在 ellipse()，两端点为直径两端） */
function flattenPath(d: string): [number, number][] {
  const tokens = d.match(/[MLCAZ]|-?\d*\.?\d+/g) ?? [];
  const pts: [number, number][] = [];
  let i = 0;
  let cmd = '';
  const num = () => Number(tokens[i++]);
  while (i < tokens.length) {
    if (/[MLCAZ]/.test(tokens[i])) cmd = tokens[i++];
    if (cmd === 'Z') continue;
    if (cmd === 'M' || cmd === 'L') pts.push([num(), num()]);
    else if (cmd === 'C') {
      const [x0, y0] = pts[pts.length - 1];
      const [x1, y1, x2, y2, x3, y3] = [num(), num(), num(), num(), num(), num()];
      for (let s = 1; s <= 16; s++) {
        const t = s / 16, u = 1 - t;
        pts.push([u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3, u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3]);
      }
    } else if (cmd === 'A') {
      const [x0, y0] = pts[pts.length - 1];
      const [rx, ry] = [num(), num()];
      i += 3;
      const [x, y] = [num(), num()];
      const [cx, cy] = [(x0 + x) / 2, (y0 + y) / 2];
      const a0 = Math.atan2((y0 - cy) / ry, (x0 - cx) / rx);
      for (let s = 1; s <= 32; s++) pts.push([cx + rx * Math.cos(a0 + (Math.PI * s) / 32), cy + ry * Math.sin(a0 + (Math.PI * s) / 32)]);
    } else throw new Error(`unsupported path command ${cmd} in ${d}`);
  }
  return pts;
}

describe('精细地图：三语与引用', () => {
  it('内容和界面文字三语齐全', () => {
    expect(validateI18n(maps, 'detailMaps', { allowEmptyLists: true })).toEqual([]);
    expect(validateI18n(CONSIDERATIONS, 'considerations', { allowEmptyLists: true })).toEqual([]);
    expect(validateI18n(DETAIL_UI, 'detailUi')).toEqual([]);
  });

  it('子区域引用的部位、鉴别项、危险信号都存在', () => {
    for (const m of maps) {
      for (const f of m.flags) {
        expect(RED_FLAG_MAP[f], f).toBeDefined();
        expect(FLAG_SHORT[f], f).toBeDefined();
      }
      for (const z of m.zones) {
        for (const r of z.parentRegions) expect(REGION_MAP[r], `${z.id} → ${r}`).toBeDefined();
        for (const c of z.considerations) expect(CONSIDERATION_MAP[c], `${z.id} → ${c}`).toBeDefined();
        for (const f of z.pinnedFlags ?? []) expect(m.flags, `${z.id} 置顶的 ${f} 必须在必答清单中`).toContain(f);
        for (const r of z.parentRegions) for (const e of REGION_MAP[r].exercises ?? []) expect(EXERCISE_MAP[e], e).toBeDefined();
      }
    }
  });

  it('每个鉴别项都被某个子区域使用', () => {
    const used = new Set(maps.flatMap(m => m.zones.flatMap(z => z.considerations)));
    for (const c of CONSIDERATIONS) expect(used.has(c.id), c.id).toBe(true);
  });

  it('特征标记只引用使用该鉴别项的地图里存在的问题和选项', () => {
    for (const m of maps) {
      const valid = new Set(m.questions.flatMap(q => q.options.map(o => `${q.id}:${o.id}`)));
      const used = new Set(m.zones.flatMap(z => z.considerations));
      for (const c of CONSIDERATIONS.filter(x => used.has(x.id)))
        for (const f of c.supporting) for (const k of f.matches ?? []) expect(valid.has(k), `${m.id}/${c.id}: ${k}`).toBe(true);
    }
  });

  it('左右侧选项不重复；腰部有“正中”', () => {
    for (const m of maps) expect(new Set(m.sides.map(s => s.id)).size, m.id).toBe(m.sides.length);
    expect(LOW_BACK_MAP.sides.map(s => s.id)).toContain('center');
  });

  it('腰部危险信号第一条始终是马尾综合征，置顶项紧随其后', () => {
    expect(LOW_BACK_MAP.flags[0]).toBe('caudaEquina');
    for (const z of LOW_BACK_MAP.zones) expect(orderFlags(LOW_BACK_MAP, [z])[0], z.id).toBe('caudaEquina');
    const side = LOW_BACK_MAP.zones.filter(z => z.id === 'lbSide');
    expect(orderFlags(LOW_BACK_MAP, side).slice(0, 2)).toEqual(['caudaEquina', 'kidney']);
    expect(orderFlags(LOW_BACK_MAP, side)).toHaveLength(LOW_BACK_MAP.flags.length);
  });

  it('颈部：神经功能受损信号（手笨、走路不稳）对每个子区域都在前四条', () => {
    for (const z of NECK_MAP.zones) expect(orderFlags(NECK_MAP, [z]).indexOf('neuroDeficit'), z.id).toBeLessThan(4);
    const inter = NECK_MAP.zones.filter(z => z.id === 'neckInterscapular');
    expect(orderFlags(NECK_MAP, inter)[1]).toBe('cardiacExertion');
  });

  it('没有鉴别项的子区域必须有说明，且有就医提示或“也可能不是这里”', () => {
    for (const m of maps)
      for (const z of m.zones.filter(x => x.considerations.length === 0)) {
        expect(z.considerationNote, z.id).toBeDefined();
        expect(!!z.seeDoctor || !!z.notHere, z.id).toBe(true);
      }
  });

  it('放射示意图的分段与对应问题的选项一致（除“不往下”外）', () => {
    for (const m of maps)
      for (const q of m.questions.filter(x => x.figure))
        expect(q.options.map(o => o.id).filter(id => id !== 'none'), `${m.id}/${q.id}`).toEqual(RADIATION_FIGURES[q.figure!].map(b => b.id));
  });

  it('分诊结果页的入口与子区域的 parentRegions 一致', () => {
    const fromMaps = Object.fromEntries(maps.flatMap(m => m.zones.flatMap(z => z.parentRegions.map(r => [r, m.id]))));
    expect(DETAIL_ENTRY_REGIONS).toEqual(fromMaps);
  });
});

describe('精细地图：出处', () => {
  it('每条医学文字都有出处，且没有“无出处”的条目', () => {
    for (const m of maps) {
      for (const key of detailCitationKeys(m)) {
        const cites = DETAIL_EVIDENCE[key];
        expect(cites?.length, `${key} 缺少出处`).toBeGreaterThan(0);
        for (const c of cites) expect(c.support, `${key} 不能是 none`).not.toBe('none');
      }
    }
  });

  it('出处文件里没有多余的键', () => {
    const keys = new Set([...maps.flatMap(detailCitationKeys), ...imagingCitationKeys(IMAGING_TERMS)]);
    for (const k of Object.keys(DETAIL_EVIDENCE)) expect(keys.has(k), `${k} 未被内容使用`).toBe(true);
  });
});

describe('精细地图：图形', () => {
  it('每个视角都有子区域；非“说不清”的子区域至少出现在一个视角里', () => {
    for (const m of maps) {
      const shapes = DETAIL_SHAPES[m.id];
      expect(Object.keys(shapes).sort()).toEqual(m.views.map(v => v.id).sort());
      const drawn = new Set(Object.values(shapes).flatMap(v => v.zones.map(z => z.zone)));
      for (const v of Object.values(shapes)) {
        expect(v.zones.length).toBeGreaterThan(0);
        for (const z of v.zones) expect(m.zones.some(x => x.id === z.zone), z.zone).toBe(true);
      }
      for (const z of m.zones) expect(drawn.has(z.id), z.id).toBe(!z.diffuse);
      expect(m.zones.filter(z => z.diffuse)).toHaveLength(1);
    }
  });

  it('同一视角内图形不重复；同一子区域最多两块（左右对称）', () => {
    for (const shapes of Object.values(DETAIL_SHAPES))
      for (const [view, v] of Object.entries(shapes)) {
        const ds = v.zones.map(z => z.d);
        expect(new Set(ds).size, view).toBe(ds.length);
        for (const id of new Set(v.zones.map(z => z.zone))) expect(v.zones.filter(z => z.zone === id).length, `${view}/${id}`).toBeLessThanOrEqual(2);
      }
  });

  it('375px 宽手机上每块点击区域宽、高都不小于 44px（设计文档 5.1）', () => {
    for (const [m, views] of Object.entries(DETAIL_SHAPES))
      for (const [view, v] of Object.entries(views)) {
        const k = phoneScale(v.viewBox);
        for (const z of v.zones) {
          const pts = flattenPath(z.d);
          const w = Math.max(...pts.map(p => p[0])) - Math.min(...pts.map(p => p[0]));
          const h = Math.max(...pts.map(p => p[1])) - Math.min(...pts.map(p => p[1]));
          expect(Math.min(w, h) * k, `${m}/${view}/${z.zone}`).toBeGreaterThanOrEqual(44);
        }
      }
  });

  it('正面看右腿、背面看左腿时镜像（画稿内侧在左）', () => {
    expect(mirrorFor('front', 'right')).toBe(true);
    expect(mirrorFor('front', 'left')).toBe(false);
    expect(mirrorFor('back', 'left')).toBe(true);
    expect(mirrorFor('back', 'right')).toBe(false);
    expect(mirrorFor('medial', 'right')).toBe(false);
    expect(mirrorAxis('30 36 140 198')).toBe(200);
  });
});

describe('精细地图：ID 冻结', () => {
  // 子区域 id 会写进用户数据（设计文档 5.2）。只能新增，不能改名或删除。
  const FROZEN_ZONES = [
    'kneeAntPatella', 'kneeInfrapatellar', 'kneeMedialLine', 'kneeMedialBelow',
    'kneeLateralLine', 'kneeLateralUpper', 'kneePopliteal', 'kneeDiffuse',
    'lbMidline', 'lbParaspinal', 'lbSide', 'lbSacroiliac', 'lbButtock', 'lbDiffuse',
    'neckSuboccipital', 'neckMidline', 'neckUpperTrap', 'neckInterscapular', 'neckAnterolateral', 'neckDiffuse',
  ];
  it('已发布的子区域 id 仍然存在', () => {
    const ids = new Set(maps.flatMap(m => m.zones.map(z => z.id)));
    for (const id of FROZEN_ZONES) expect(ids.has(id), id).toBe(true);
  });
});

describe('精细地图：不诊断、不排序', () => {
  const zones = ['kneeMedialLine', 'kneeAntPatella'].map(id => KNEE_MAP.zones.find(z => z.id === id)!);

  it('鉴别项的顺序和数量不随回答变化', () => {
    const a = buildChecklist(KNEE_MAP, 'right', zones, {}, [], 'zh');
    const b = buildChecklist(KNEE_MAP, 'right', zones, { onset: 'injury', features: ['locking', 'givingWay'], age: '45plus' }, [], 'zh');
    const c = buildChecklist(KNEE_MAP, 'right', zones, { onset: 'gradual', features: ['stairsSquat'], age: 'under18' }, [], 'zh');
    expect(b.considerations).toEqual(a.considerations);
    expect(c.considerations).toEqual(a.considerations);
    expect(a.considerations).toHaveLength(4);
  });

  it('特征标记只看单条特征是否与回答一致', () => {
    const given = answerKeys({ onset: 'injury', features: ['locking'] });
    expect(featureMatches(['features:locking'], given)).toBe(true);
    expect(featureMatches(['onset:gradual'], given)).toBe(false);
    expect(featureMatches(undefined, given)).toBe(false);
  });

  it('没回答的问题不出现在描述里', () => {
    const d = buildDescription(KNEE_MAP, 'right', zones, { onset: 'injury' }, 'zh');
    expect(d).toContain('右膝');
    expect(d).toContain('主要位置：内侧关节缝');
    expect(d).toContain('起病：扭伤、撞击或跳落后');
    expect(d).not.toContain('年龄');
    expect(d).not.toContain('表现');
  });

  it('腰部描述写明左右侧和放射范围', () => {
    const z = LOW_BACK_MAP.zones.filter(x => x.id === 'lbButtock');
    const d = buildDescription(LOW_BACK_MAP, 'center', z, { radiation: 'belowKnee' }, 'zh');
    expect(d).toContain('腰部正中');
    expect(d).toContain('放射：过了膝盖到小腿');
  });

  it('核实清单包含描述、检查和问题，三语都能生成', () => {
    for (const lang of LANGS) {
      const c = buildChecklist(KNEE_MAP, 'left', zones, { features: ['swelling'] }, ['x'], lang);
      const text = checklistText(c, lang);
      expect(text).toContain(c.description);
      expect(c.tests.length).toBeGreaterThan(0);
      expect(c.questions.length).toBeGreaterThan(0);
      expect(text).toContain(DETAIL_UI.checklistAfter[lang]);
    }
  });

  const texts = JSON.stringify([maps, CONSIDERATIONS, DETAIL_UI]);
  it('不出现诊断式措辞', () => {
    // “can be diagnosed with a thorough examination” 说的是医生怎么诊断，允许；禁止的是对用户下结论
    for (const banned of ['你可能是', '你患有', '诊断为', '最可能', '你的节段', 'most likely', 'you probably have', 'you have been diagnosed', 'you are diagnosed', '最も可能性'])
      expect(texts.includes(banned), banned).toBe(false);
  });

  it('查体说明只写用途，不写操作步骤', () => {
    const purposes = JSON.stringify(CONSIDERATIONS.flatMap(c => c.clinicianTests.map(t => t.purpose)));
    // “能否主动伸直膝盖”描述的是检查内容，不是让用户自己做
    for (const verb of ['自己做', '自己试', '用力推', '弯曲到', 'try it yourself', 'do it yourself', 'push your', 'bend your knee to', '自分で試', '自分でやって'])
      expect(purposes.includes(verb), verb).toBe(false);
  });
});

describe('影像报告对照（阶段 3.5）', () => {
  it('术语三语齐全，每条医学文字都有出处', () => {
    expect(validateI18n(IMAGING_TERMS, 'imagingTerms')).toEqual([]);
    for (const key of imagingCitationKeys(IMAGING_TERMS)) {
      expect(DETAIL_EVIDENCE[key]?.length, `${key} 缺少出处`).toBeGreaterThan(0);
      for (const c of DETAIL_EVIDENCE[key]) expect(c.support, key).not.toBe('none');
    }
  });

  it('术语引用的危险信号、子区域、放射选项都存在于对应地图', () => {
    for (const term of IMAGING_TERMS) {
      const m = DETAIL_MAPS[term.map];
      if (term.alertFlag) expect(RED_FLAG_MAP[term.alertFlag], term.id).toBeDefined();
      for (const z of term.typicalZones ?? []) expect(m.zones.some(x => x.id === z), `${term.id} → ${z}`).toBe(true);
      const q = m.questions.find(x => x.figure);
      for (const r of term.typicalRadiation ?? []) expect(q?.options.some(o => o.id === r), `${term.id} → ${r}`).toBe(true);
      expect(term.meaning || term.alertFlag, `${term.id} 需要解释或危险提示`).toBeTruthy();
    }
    for (const m of maps) expect(IMAGING_TERMS.some(x => x.map === m.id), m.id).toBe(true);
  });

  it('已发布的影像术语 id 仍然存在（会写进用户数据）', () => {
    for (const id of ['kMeniscusTear', 'kCollateral', 'kOsteoarthritis', 'kBakersCyst', 'kPatellarTendonTear',
      'lbDiscHerniation', 'lbDegeneration', 'lbAnnularTear', 'lbFacetArthritis', 'lbStenosis', 'lbSpondylolisthesis',
      'lbCompressionFracture', 'lbCaudaCompression', 'nDegeneration', 'nDiscHerniation', 'nForaminalStenosis', 'nCordCompression'])
      expect(IMAGING_MAP[id], id).toBeDefined();
  });

  it('问题模板的占位符都能被替换，没写侧别和节段时也通顺', () => {
    for (const term of IMAGING_TERMS)
      for (const lang of LANGS)
        for (const q of term.verifyQuestions[lang]) {
          expect(fillTemplate(q, { id: term.id, side: 'left', level: 'L4/5' }, lang)).not.toMatch(/[{}]/);
          expect(fillTemplate(q, { id: term.id }, lang)).not.toMatch(/[{}]|\s{2}/);
        }
    expect(fillTemplate('报告上{level}{side}的椎间盘突出', { id: 'x', side: 'left', level: 'L4/5' }, 'zh')).toBe('报告上L4/5左侧的椎间盘突出');
  });

  it('并排对照只列出两边，不输出“一致 / 不一致”的结论', () => {
    const zones = LOW_BACK_MAP.zones.filter(z => z.id === 'lbButtock');
    for (const lang of LANGS) {
      const rows = comparisonRows(IMAGING_MAP.lbDiscHerniation, { id: 'lbDiscHerniation', side: 'left' }, LOW_BACK_MAP, 'right', zones, { radiation: 'foot' }, lang);
      expect(rows.map(r => r.label)).toHaveLength(3);
      const txt = JSON.stringify(rows);
      for (const w of ['一致', '不符', '对得上', 'match', 'consistent', '一致し', '合って']) expect(txt.includes(w), w).toBe(false);
    }
  });

  it('勾选的报告用语进入核实清单，问题已替换侧别和节段', () => {
    const zones = LOW_BACK_MAP.zones.filter(z => z.id === 'lbButtock');
    const c = buildChecklist(LOW_BACK_MAP, 'left', zones, {}, [], 'zh', [{ id: 'lbDiscHerniation', side: 'left', level: 'L5/S1' }], IMAGING_MAP);
    expect(c.imaging).toEqual(['椎间盘突出 / 膨出 / 脱出（L5/S1，左侧）']);
    expect(c.questions[0]).toContain('L5/S1左侧');
    expect(checklistText(c, 'zh')).toContain('报告上的发现');
  });
});

describe('AI 提示词与保存到康复日志（阶段 4）', () => {
  it('提示词包含描述、报告原文，并要求不下诊断', () => {
    for (const lang of LANGS) {
      const p = buildDetailPrompt({ lang, description: 'DESC', flags: [], considerations: ['A'], imaging: ['IMG'], reportText: 'REPORT TEXT' });
      expect(p).toContain('DESC');
      expect(p).toContain('REPORT TEXT');
      expect(p).toContain('IMG');
    }
    expect(buildDetailPrompt({ lang: 'zh', description: 'd', flags: [], considerations: [], imaging: [], reportText: ' ' })).toContain('（未提供）');
    expect(buildDetailPrompt({ lang: 'zh', description: 'd', flags: [], considerations: [], imaging: [], reportText: '' })).toContain('不要给出诊断');
  });

  const snap = {
    id: 's1', at: '2026-10-22T05:00:00.000Z', map: 'lowBack', side: 'left', zoneIds: ['lbButtock'],
    answers: { radiation: 'foot' }, imaging: [{ id: 'lbDiscHerniation', side: 'left' as const, level: 'L5/S1' }],
  };

  it('保存的结果按任意语言重新生成描述', () => {
    expect(snapshotDescription(snap, 'zh')).toBe(buildDescription(LOW_BACK_MAP, 'left', LOW_BACK_MAP.zones.filter(z => z.id === 'lbButtock'), { radiation: 'foot' }, 'zh'));
    expect(snapshotDescription(snap, 'en')).toContain('Lower back, left side');
    expect(snapshotImaging(snap, 'ja')[0]).toContain('L5/S1');
    expect(snapshotDescription({ ...snap, map: 'gone' }, 'zh')).toBeUndefined();
  });

  it('带 detailSnapshots 的备份可以正常导入，旧备份也不受影响', () => {
    const at = '2026-10-22T05:00:00.000Z';
    const cond: Condition = {
      id: 'c1', createdAt: at, updatedAt: at, title: { text: '腰痛' }, regionIds: ['lowerBack'], status: 'active', detailSnapshots: [snap],
    };
    const withSnap = parseImport(JSON.stringify(buildExport({ ...emptyData(), conditions: [cond] }, emptyMeta(), at, 'test')));
    expect(withSnap.ok).toBe(true);
    if (withSnap.ok) expect(withSnap.data.conditions[0].detailSnapshots?.[0].zoneIds).toEqual(['lbButtock']);
    const { detailSnapshots: _drop, ...old } = cond;
    expect(parseImport(JSON.stringify(buildExport({ ...emptyData(), conditions: [old] }, emptyMeta(), at, 'test'))).ok).toBe(true);
  });
});
