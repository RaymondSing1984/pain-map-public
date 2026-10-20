// 全部逐条证据数据的单一入口，由 evidenceStore.ts 按需加载为独立分包，避免主包超过 500 kB。
export { SOURCE_MAP, GUIDANCE_EVIDENCE, MED_SAFETY_EVIDENCE } from './evidence';
export { RED_FLAG_EVIDENCE } from './redFlagEvidence';
export { EXERCISE_EVIDENCE } from './exerciseEvidence';
export { MUSCLE_EVIDENCE } from './muscleEvidence';
