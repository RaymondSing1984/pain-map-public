// 医疗数据更新记录：每条对应 audits/ 下的一份审核记录，verifiedAt 取该轮最后一次联网核对的时间（UTC）。
// 新增一轮核对后在最前面加一条；tests/updates.test.ts 会检查第一条与当前 verification.json 的时间一致。
import type { L } from './types';

export interface UpdateEntry {
  date: string;
  /** ISO UTC，该轮最后一次 `npm run verify:evidence` 的 checkedAt */
  verifiedAt: string;
  title: L;
  summary: L;
  /** 仓库内的审核记录路径 */
  record: string;
}

export const UPDATES: UpdateEntry[] = [
  {
    date: '2026-11-11',
    verifiedAt: '2026-11-11T15:31:58Z',
    title: { zh: 'AAOS 链接迁移与全站复核', en: 'AAOS link migration and site-wide recheck', ja: 'AAOS リンクの移行とサイト全体の再確認' },
    summary: {
      zh: 'AAOS OrthoInfo 网站迁到新域名，27 个来源链接改为新地址，420 条摘录在新地址全部匹配。主站 939 条：882 通过、1 失败（欧盟委员会 112 页面对脚本未返回正文，浏览器确认原句仍在）、56 条为本工具的范围声明，无需出处（此前记为“跳过”）；精细地图 501 条全部通过。StatPearls 6 条脚本改在 Europe PMC 镜像上核对，并在浏览器中对 NCBI 原页面复核，全部匹配。',
      en: 'AAOS OrthoInfo moved to a new domain; 27 source links now point to the new addresses and all 420 quotes matched there. Main site 939: 882 passed, 1 failed (the European Commission 112 page did not serve its text to the script; a browser confirmed the sentence was still there), 56 are scope statements of this tool that need no source (previously counted as skipped); detail maps 501 all passed. The script now checks six StatPearls quotes on the Europe PMC mirror; they were also rechecked on the NCBI pages in a browser and all matched.',
      ja: 'AAOS OrthoInfo が新ドメインに移転したため、出典リンク 27 件を新アドレスに変更し、抜粋 420 件すべてが新アドレスで一致。本サイト 939 件：合格 882、不合格 1（欧州委員会 112 ページがスクリプトに本文を返さず、ブラウザで原文の存在を確認）、56 件は本ツールの適用範囲の説明で出典不要（以前は「スキップ」と記載）。詳細マップ 501 件すべて合格。StatPearls の 6 件はスクリプトで Europe PMC のミラーを確認し、ブラウザで NCBI の原ページも再確認、すべて一致。',
    },
    record: 'audits/recheck-2026-11-11/README.md',
  },
  {
    date: '2026-11-05',
    verifiedAt: '2026-11-05T07:38:17Z',
    title: { zh: 'NHS 页面改版与受阻引用补核', en: 'NHS page revisions and blocked-citation recheck', ja: 'NHS ページ改訂とブロックされた引用の再確認' },
    summary: {
      zh: 'NHS 外周动脉疾病、骨质疏松两页改版，按新版更新引用；脚本受阻的 19 页、81 条摘录在浏览器中逐页复核全部匹配。主站 939 条：883 通过、0 失败、56 跳过（07:28 UTC）；精细地图 501 条全部通过（07:38 UTC）。',
      en: 'Citations updated for the revised NHS peripheral arterial disease and osteoporosis pages; 81 quotes on 19 script-blocked pages rechecked in a browser, all matched. Main site 939: 883 passed, 0 failed, 56 skipped (07:28 UTC); detail maps 501 all passed (07:38 UTC).',
      ja: 'NHS の末梢動脈疾患・骨粗しょう症ページの改訂に合わせて引用を更新。スクリプトでブロックされた 19 ページ・81 件の抜粋をブラウザで再確認し、すべて一致。本サイト 939 件：合格 883、不合格 0、スキップ 56（07:28 UTC）。詳細マップ 501 件すべて合格（07:38 UTC）。',
    },
    record: 'audits/browser-queue-2026-11-05/README.md',
  },
  {
    date: '2026-10-25',
    verifiedAt: '2026-10-25T12:26:38Z',
    title: { zh: 'v1.2.2 医疗数据修正', en: 'v1.2.2 medical data fixes', ja: 'v1.2.2 医療データ修正' },
    summary: {
      zh: '修正 NHS 腹痛重定向、急腹症引用、膝部抗凝药就医警示和精细地图鉴别缺口；新增 4 篇 StatPearls 文献。主站 939 条、精细地图 501 条全部通过。',
      en: 'Fixed the NHS abdominal pain redirect, acute abdomen citations, the knee anticoagulant warning and detail-map differential gaps; added 4 StatPearls articles. Main site 939 and detail maps 501 all passed.',
      ja: 'NHS 腹痛ページのリダイレクト、急性腹症の引用、膝の抗凝固薬の受診警告、詳細マップの鑑別の不足を修正。StatPearls 文献 4 本を追加。本サイト 939 件・詳細マップ 501 件すべて合格。',
    },
    record: 'audits/release-handover-2026-10-26.md',
  },
  {
    date: '2026-10-23',
    verifiedAt: '2026-10-23T04:25:00Z',
    title: { zh: '精细地图新增 5 项', en: '5 new detail-map items', ja: '詳細マップに 5 項目追加' },
    summary: {
      zh: '按来源复核结论上线小关节关节病、颈源性头痛等 5 项，精细地图出处增至 477 条，全部通过。',
      en: 'Added 5 items such as facet joint arthropathy and cervicogenic headache after source review; detail-map citations rose to 477, all passed.',
      ja: '出典の再確認を経て、椎間関節症・頸原性頭痛など 5 項目を公開。詳細マップの出典は 477 件となり、すべて合格。',
    },
    record: 'audits/detail-map-2026-10-22/README.md',
  },
  {
    date: '2026-10-22',
    verifiedAt: '2026-10-22T15:41:00Z',
    title: { zh: '主站医疗正确性复核', en: 'Main-site medical accuracy review', ja: '本サイトの医学的正確性レビュー' },
    summary: {
      zh: '逐条对照原文，修正练习、肌肉卡片、处理原则和部位提示中约 30 处文字或引用，更换约 20 条不对应部位的引用。909 条中 849 条匹配，0 失败。',
      en: 'Checked each item against its source; fixed about 30 texts or citations in exercises, muscle cards, guidance and region hints, and replaced about 20 citations that did not fit their region. 849 of 909 matched, 0 failed.',
      ja: '各項目を原文と照合し、運動・筋肉カード・対処の原則・部位ヒントの約 30 か所の文言や引用を修正、部位に合わない引用約 20 件を差し替え。909 件中 849 件一致、不合格 0。',
    },
    record: 'audits/main-site-accuracy-review-2026-10-22.md',
  },
  {
    date: '2026-10-22',
    verifiedAt: '2026-10-22T13:52:00Z',
    title: { zh: '精细地图出处核对', en: 'Detail-map citation check', ja: '詳細マップの出典確認' },
    summary: {
      zh: '膝、腰、颈三张精细地图与影像报告用语共 420 条出处，联网或浏览器核对全部通过；医疗正确性复核修正 8 处。',
      en: '420 citations for the knee, low back and neck maps and imaging terms all passed online or browser checks; the accuracy review fixed 8 items.',
      ja: '膝・腰・首の詳細マップと画像レポート用語の出典 420 件が、オンラインまたはブラウザ確認ですべて合格。正確性レビューで 8 か所を修正。',
    },
    record: 'audits/detail-map-2026-10-22/README.md',
  },
  {
    date: '2026-10-22',
    verifiedAt: '2026-10-22T09:29:40Z',
    title: { zh: '全站出处复核', en: 'Site-wide citation recheck', ja: 'サイト全体の出典再確認' },
    summary: {
      zh: '884 条中 824 条匹配（120 条浏览器补核），1 条失败（欧盟委员会 112 页面对脚本返回维护页，浏览器确认原句仍在），59 条跳过。',
      en: '824 of 884 matched (120 by browser), 1 failed (the European Commission 112 page served a maintenance page to the script; a browser confirmed the sentence was still there), 59 skipped.',
      ja: '884 件中 824 件一致（うち 120 件はブラウザで確認）、不合格 1 件（欧州委員会 112 ページがスクリプトにメンテナンス画面を返したが、ブラウザで原文の存在を確認）、スキップ 59 件。',
    },
    record: 'audits/verification-recheck-2026-10-22.md',
  },
  {
    date: '2026-10-21',
    verifiedAt: '2026-10-21T03:18:08Z',
    title: { zh: '医疗正文修订', en: 'Medical text revision', ja: '医療本文の改訂' },
    summary: {
      zh: '对照公开网页依据撤下或改写正文，旧记录保持兼容。884 条中 825 条摘录或锚点匹配。',
      en: 'Removed or rewrote text against public web sources, keeping old records compatible. 825 of 884 quotes or anchors matched.',
      ja: '公開ウェブの根拠と照合して本文を削除・書き換え、旧記録との互換性を維持。884 件中 825 件の抜粋またはアンカーが一致。',
    },
    record: 'audits/medical-content-revision-2026-10-21.md',
  },
  {
    date: '2026-10-21',
    verifiedAt: '2026-10-21T00:22:00Z',
    title: { zh: '删除书籍来源', en: 'Book sources removed', ja: '書籍の出典を削除' },
    summary: {
      zh: '只保留可直接打开的网页来源，撤下仅靠书籍支撑的结论。当时全站 833 条出处，其中 672 条网页摘录逐字匹配。',
      en: 'Kept only web sources that can be opened directly and removed claims backed only by books. 833 citations at the time; 672 web quotes matched word for word.',
      ja: '直接開けるウェブの出典のみを残し、書籍だけが根拠の記述を削除。当時の出典は 833 件、うち 672 件のウェブ抜粋が完全一致。',
    },
    record: 'audits/evidence-trace-2026-10-20/book-removal.md',
  },
];

export const UPDATES_UI = {
  nav: { zh: '更新记录', en: 'Updates', ja: '更新履歴' },
  heading: { zh: '医疗数据更新记录', en: 'Medical data update log', ja: '医療データ更新履歴' },
  intro: {
    zh: '每次更新医疗内容后，所有出处都会联网逐条核对原文。验证时间为该轮最后一次核对的时间（UTC）。标注出处不等于医学批准。',
    en: 'After each medical content update, every citation is checked online against its source. The verification time is the last check of that round (UTC). Citing a source is not medical approval.',
    ja: '医療内容を更新するたびに、すべての出典をオンラインで原文と照合しています。確認日時はその回の最後の照合時刻（UTC）です。出典の記載は医学的な承認ではありません。',
  },
  verifiedAt: { zh: '验证时间', en: 'Verified', ja: '確認日時' },
  record: { zh: '审核记录', en: 'Audit record', ja: '監査記録' },
} satisfies Record<string, L>;
