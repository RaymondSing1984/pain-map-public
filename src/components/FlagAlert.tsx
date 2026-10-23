// 勾选危险信号后的行动提示。分诊（自查卡片、弹窗、结果页）与康复模块（每周复查）共用。
// inline：自查卡片 / 弹窗中的简版（只提示急救与当天就医）；完整版用于结果页与康复“今日”。
import { forwardRef } from 'react';
import { useLang } from '../i18n';
import { UI } from '../data/ui';
import type { RedFlagLevel } from '../data/types';
import { CitedParagraph } from './Evidence';

interface Props {
  /** 已勾选项中最高的紧急程度；null 表示不显示 */
  level: RedFlagLevel | null;
  inline?: boolean;
}

export const FlagAlert = forwardRef<HTMLElement, Props>(function FlagAlert({ level, inline = false }, ref) {
  const { t } = useLang();
  if (level === 'emergency')
    return (
      <section className={`alert emergency${inline ? ' inline' : ''}`} role="alert" ref={ref}>
        <h3>{t(UI.alertEmergencyTitle)}</h3>
        <p>{t(UI.alertEmergency)}</p>
        <CitedParagraph className="emergency-numbers" text={t(UI.emergencyNumbersAlert)} pick={ev => ev.EMERGENCY_NUMBER_EVIDENCE} prefix={`ev-numbers-alert${inline ? '-inline' : ''}`} />
        <CitedParagraph text={t(UI.noAmbulance)} pick={ev => ev.NOTE_EVIDENCE.noAmbulance} prefix={`ev-noambulance${inline ? '-inline' : ''}`} />
      </section>
    );
  if (level === 'sameDay')
    return inline ? (
      <section className="alert sameDay inline" role="alert">
        <p>{t(UI.alertSameDayInline)}</p>
      </section>
    ) : (
      <section className="alert sameDay" role="alert">
        <h3>{t(UI.alertSameDayTitle)}</h3>
        <p>{t(UI.alertSameDay)}</p>
        <CitedParagraph text={t(UI.cannotReachDoctor)} pick={ev => ev.NOTE_EVIDENCE.cannotReachDoctor} prefix="ev-cannotreach-sameday" />
      </section>
    );
  if (level === 'urgent' && !inline)
    return (
      <section className="alert urgent" role="alert">
        <h3>{t(UI.alertUrgentTitle)}</h3>
        <p>{t(UI.alertUrgent)}</p>
        <CitedParagraph text={t(UI.cannotReachDoctor)} pick={ev => ev.NOTE_EVIDENCE.cannotReachDoctor} prefix="ev-cannotreach-urgent" />
      </section>
    );
  return null;
});

/** 已勾选危险信号中最高的紧急程度 */
export function topLevel(levels: RedFlagLevel[]): RedFlagLevel | null {
  if (levels.includes('emergency')) return 'emergency';
  if (levels.includes('sameDay')) return 'sameDay';
  if (levels.includes('urgent')) return 'urgent';
  return null;
}
