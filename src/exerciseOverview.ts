// 练习总览：把所选部位所有候选肌肉的练习按 id 去重，
// 同一动作只出现一次，并保留它与哪些部位、哪些肌肉相关。
// 这只是资料的组织方式，不是训练计划：不排序推荐、不累加次数、不生成频率或进阶规则。
import { REGION_MAP } from './data/regions';
import { MUSCLE_MAP } from './data/muscles';

export interface ExerciseRef {
  region: string;
  muscle: string;
}

export interface OverviewItem {
  exercise: string;
  refs: ExerciseRef[];
  regionRefs?: string[];
}

/** 按部位顺序 → 肌肉顺序 → 练习顺序首次出现的先后排列 */
export function exerciseOverview(regionIds: string[]): OverviewItem[] {
  const byId = new Map<string, OverviewItem>();
  for (const region of regionIds) {
    for (const { muscle } of REGION_MAP[region].muscles) {
      for (const exercise of MUSCLE_MAP[muscle].exercises) {
        let item = byId.get(exercise);
        if (!item) byId.set(exercise, (item = { exercise, refs: [] }));
        if (!item.refs.some(r => r.region === region && r.muscle === muscle)) item.refs.push({ region, muscle });
      }
    }
    for (const exercise of REGION_MAP[region].exercises ?? []) {
      let item = byId.get(exercise);
      if (!item) byId.set(exercise, (item = { exercise, refs: [] }));
      item.regionRefs ??= [];
      if (!item.regionRefs.includes(region)) item.regionRefs.push(region);
    }
  }
  return [...byId.values()];
}
