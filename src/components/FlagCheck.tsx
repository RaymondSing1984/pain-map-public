// 危险信号自查弹窗：点击疼痛部位后弹出，按类别列出当前可见的危险信号。
// 每条只显示一行短标题，“详情”展开 redFlags.ts 中的完整描述。
// 作答状态仍由 flagState.ts 管理，本组件只负责展示与转发操作。
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLang } from '../i18n';
import { UI } from '../data/ui';
import { RED_FLAG_MAP } from '../data/redFlags';
import { FLAG_SHORT } from '../data/flagGroups';
import type { FlagGroupView } from '../flagState';

const LEVEL_LABEL = { emergency: UI.levelEmergency, sameDay: UI.levelSameDay, urgent: UI.levelUrgent } as const;

interface Props {
  open: boolean;
  areas: string;
  groups: FlagGroupView[];
  checked: string[];
  newIds: Set<string>;
  isNone: boolean;
  needsRecheck: boolean;
  onToggle: (id: string) => void;
  onNone: () => void;
  onConfirm: () => void;
  onClose: () => void;
  /** 勾选了急救/当天就医项时显示的行动提示 */
  alert: ReactNode;
}

export function FlagCheck({ open, areas, groups, checked, newIds, isNone, needsRecheck, onToggle, onNone, onConfirm, onClose, alert }: Props) {
  const { t } = useLang();
  const ref = useRef<HTMLDialogElement>(null);
  const [details, setDetails] = useState<Set<string>>(new Set());
  const [folded, setFolded] = useState<Set<string>>(new Set());

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setFolded(new Set());
      d.showModal();
      d.querySelector('.flag-check-body')?.scrollTo({ top: 0 });
    } else if (!open && d.open) d.close();
  }, [open]);

  const flip = (set: Set<string>, id: string) => {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  };

  const hasChecked = checked.length > 0;

  return (
    <dialog
      ref={ref}
      className="flag-check"
      aria-labelledby="flag-check-title"
      onCancel={e => {
        e.preventDefault();
        onClose();
      }}
    >
      <header className="flag-check-head">
        <h2 id="flag-check-title">{t(UI.flagCheckTitle)}</h2>
        <button type="button" className="close-btn" onClick={onClose} aria-label={t(UI.flagLater)}>
          ×
        </button>
      </header>
      <div className="flag-check-body">
        <p className="questions-for">
          {t(UI.flagCheckFor)}
          <strong>{areas}</strong>
        </p>
        <p className="muted small">{t(UI.flagCheckHint)}</p>
        {needsRecheck && (
          <p className="notice" role="status">
            {t(UI.flagsChanged)}
          </p>
        )}

        {groups.map(({ group, items }) => {
          const nChecked = items.filter(i => checked.includes(i.id)).length;
          const hasNew = items.some(i => newIds.has(i.id));
          // 有勾选项的分类不允许折叠，避免遗漏已选内容
          const isFolded = folded.has(group.id) && nChecked === 0;
          const levels = new Set(items.map(i => RED_FLAG_MAP[i.id].level));
          return (
            <section key={group.id} className="flag-cat">
              <button
                type="button"
                className="flag-cat-head"
                aria-expanded={!isFolded}
                onClick={() => setFolded(f => flip(f, group.id))}
              >
                <span className="flag-cat-title">{t(group.title)}</span>
                <span className="flag-cat-meta">
                  {hasNew && <span className="tag new">{t(UI.flagNewTag)}</span>}
                  {levels.has('emergency') && <span className="dot emergency" aria-hidden />}
                  {nChecked > 0 ? (
                    <span className="tag checked">{t(UI.flagGroupChecked).replace('{n}', String(nChecked))}</span>
                  ) : (
                    <span>{t(UI.flagGroupCount).replace('{n}', String(items.length))}</span>
                  )}
                  <span className="chev" aria-hidden>
                    {isFolded ? '▸' : '▾'}
                  </span>
                </span>
              </button>
              {!isFolded &&
                items.map(({ id, regional }) => {
                  const f = RED_FLAG_MAP[id];
                  const on = checked.includes(id);
                  const showDetail = details.has(id);
                  return (
                    <div key={id} className={`flag compact ${f.level} ${on ? 'on' : ''}`}>
                      <input id={`flag-${id}`} type="checkbox" checked={on} onChange={() => onToggle(id)} />
                      <label htmlFor={`flag-${id}`} className="flag-main">
                        <span className="flag-tags">
                          <span className="flag-level">{t(LEVEL_LABEL[f.level])}</span>
                          {regional && <span className="tag regional">{t(UI.flagRegionalTag)}</span>}
                          {newIds.has(id) && <span className="tag new">{t(UI.flagNewTag)}</span>}
                        </span>
                        <span className="flag-text">{t(FLAG_SHORT[id])}</span>
                      </label>
                      <button
                        type="button"
                        className="link-btn detail-btn"
                        aria-expanded={showDetail}
                        onClick={() => setDetails(d => flip(d, id))}
                      >
                        {t(UI.flagDetails)} {showDetail ? '▴' : '▾'}
                      </button>
                      {showDetail && <p className="flag-detail">{t(f.text)}</p>}
                    </div>
                  );
                })}
            </section>
          );
        })}
        {alert}
      </div>
      <footer className="flag-check-foot">
        {hasChecked ? (
          <>
            <button type="button" className="btn primary big" onClick={onConfirm}>
              {t(needsRecheck ? UI.confirmChecked : UI.flagDone)}
            </button>
            <p className="muted small">{t(UI.flagNoneDisabled)}</p>
          </>
        ) : (
          <button type="button" className={`btn big none-btn ${isNone ? 'on' : ''}`} onClick={onNone}>
            {isNone ? '✓ ' : ''}
            {t(UI.noneApply)}
          </button>
        )}
        <button type="button" className="link-btn later-btn" onClick={onClose}>
          {t(UI.flagLater)}
        </button>
      </footer>
    </dialog>
  );
}
