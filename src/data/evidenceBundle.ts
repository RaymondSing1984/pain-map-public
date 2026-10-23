// 全部逐条证据数据的单一入口，由 evidenceStore.ts 按需加载为独立分包，避免主包超过 500 kB。
export { SOURCE_MAP, GUIDANCE_EVIDENCE, MED_SAFETY_EVIDENCE } from './evidence';
export { RED_FLAG_EVIDENCE } from './redFlagEvidence';
export { EXERCISE_EVIDENCE } from './exerciseEvidence';
export { MUSCLE_EVIDENCE } from './muscleEvidence';
export { EXERCISE_RULES_EVIDENCE, EMERGENCY_NUMBER_EVIDENCE, NOTE_EVIDENCE } from './uiEvidence';
export { REGION_EVIDENCE } from './regionEvidence';
export { REGION_MUSCLE_EVIDENCE, REGION_EXERCISE_EVIDENCE } from './regionMappingEvidence';
export { DETAIL_EVIDENCE } from './detailEvidence';
