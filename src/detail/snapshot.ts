// 保存到康复日志的精细地图结果：按需要的语言重新生成文字（交接单输出语言可能与界面语言不同）。
import { DETAIL_MAPS, zoneLabelFor } from '../data/detailMaps';
import { IMAGING_MAP } from '../data/detailImaging';
import type { DetailMapId, L, Lang } from '../data/types';
import type { DetailSnapshot } from '../detailHandoff';
import { buildDescription, imagingLabel, type Leg } from './logic';

/** “我的描述”；地图或子区域 id 已不存在时返回 undefined（id 冻结，正常不会发生） */
export function snapshotDescription(s: DetailSnapshot, lang: Lang): string | undefined {
  const map = DETAIL_MAPS[s.map as DetailMapId];
  if (!map) return undefined;
  // 已下线的子区域仍按名称写出（RETIRED_DETAIL_ZONES）
  const zones = s.zoneIds.map(zoneLabelFor).filter((l): l is L => !!l).map(label => ({ label }));
  return buildDescription(map, s.side as Leg, zones, s.answers, lang);
}

/** 勾选的影像报告用语（含报告写的侧别和节段） */
export function snapshotImaging(s: DetailSnapshot, lang: Lang): string[] {
  return (s.imaging ?? []).filter(p => IMAGING_MAP[p.id]).map(p => imagingLabel(IMAGING_MAP[p.id], p, lang));
}
