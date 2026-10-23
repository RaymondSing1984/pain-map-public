// 三语完整性校验（供 data.test.ts 使用，并有独立的负例测试 i18nCheck.test.ts）。
//
// 识别规则：对象只要含有 zh / en / ja 任一键，就视为“翻译对象”，并严格要求：
//   - 键恰好是 zh、en、ja 三个（不多不少）；
//   - 要么三个值都是非空字符串（L），
//   - 要么三个值都是字符串数组，且条目数相同、每条都是非空字符串（LList）。
// 不含语言键的普通业务对象会被递归检查其内部字段。
import { LANGS } from '../src/data/types';

const LANG_SET = new Set<string>(LANGS);

export function validateI18n(value: unknown, path = 'root', options: { allowEmptyLists?: boolean } = {}): string[] {
  const errors: string[] = [];
  const visit = (v: unknown, p: string) => {
    if (Array.isArray(v)) return v.forEach((x, i) => visit(x, `${p}[${i}]`));
    if (!v || typeof v !== 'object') return;
    const keys = Object.keys(v);
    const langKeys = keys.filter(k => LANG_SET.has(k));
    if (langKeys.length === 0) {
      for (const k of keys) visit((v as Record<string, unknown>)[k], `${p}.${k}`);
      return;
    }
    // —— 翻译对象 ——
    for (const l of LANGS) if (!keys.includes(l)) errors.push(`${p}: 缺少 ${l}`);
    for (const k of keys) if (!LANG_SET.has(k)) errors.push(`${p}: 多余的键 ${k}`);
    const obj = v as Record<string, unknown>;
    const present = LANGS.filter(l => l in obj);
    const kinds = new Set(present.map(l => (Array.isArray(obj[l]) ? 'list' : typeof obj[l])));
    if (kinds.size > 1) {
      errors.push(`${p}: 各语言类型不一致（${present.map(l => `${l}=${Array.isArray(obj[l]) ? 'list' : typeof obj[l]}`).join(', ')}）`);
      return;
    }
    const kind = [...kinds][0];
    if (kind === 'string') {
      for (const l of present) if (!(obj[l] as string).trim()) errors.push(`${p}.${l}: 空字符串`);
    } else if (kind === 'list') {
      const lists = present.map(l => obj[l] as unknown[]);
      const lengths = lists.map(x => x.length);
      if (new Set(lengths).size > 1) errors.push(`${p}: 各语言条目数不一致（${present.map((l, i) => `${l}=${lengths[i]}`).join(', ')}）`);
      if (!options.allowEmptyLists && lengths.some(n => n === 0)) errors.push(`${p}: 存在空列表`);
      present.forEach(l =>
        (obj[l] as unknown[]).forEach((item, i) => {
          if (typeof item !== 'string') errors.push(`${p}.${l}[${i}]: 不是字符串`);
          else if (!item.trim()) errors.push(`${p}.${l}[${i}]: 空字符串`);
        })
      );
    } else {
      errors.push(`${p}: 翻译值必须是字符串或字符串列表（实际为 ${kind}）`);
    }
  };
  visit(value, path);
  return errors;
}
