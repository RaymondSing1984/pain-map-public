// 医疗数据更新记录页（#/updates），数据见 data/updates.ts。
import { useLang } from './i18n';
import { UPDATES, UPDATES_UI } from './data/updates';

const REPO = 'https://github.com/RaymondSing1984/pain-map-public/blob/master/';
const utc = (iso: string) => iso.slice(0, 16).replace('T', ' ') + ' UTC';

export function UpdatesPage() {
  const { t } = useLang();
  return (
    <section>
      <h2>{t(UPDATES_UI.heading)}</h2>
      <p className="muted">{t(UPDATES_UI.intro)}</p>
      {UPDATES.map(u => (
        <article key={u.date + u.record + u.verifiedAt} className="card">
          <h3>
            {u.date} · {t(u.title)}
          </h3>
          <p>{t(u.summary)}</p>
          <p className="muted">
            {t(UPDATES_UI.verifiedAt)}: <time dateTime={u.verifiedAt}>{utc(u.verifiedAt)}</time> ·{' '}
            <a href={REPO + u.record} target="_blank" rel="noopener noreferrer">
              {t(UPDATES_UI.record)}
            </a>
          </p>
        </article>
      ))}
    </section>
  );
}
