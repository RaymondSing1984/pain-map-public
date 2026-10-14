// 开发用：一次性查看全部简笔画与人体图，便于检查姿势是否正确。访问 /gallery.html（不会被打包进生产构建）。
import { createRoot } from 'react-dom/client';
import { LangProvider } from '../i18n';
import { Pictogram } from '../components/Pictogram';
import { BodyMap } from '../components/BodyMap';
import { POSES } from '../components/pictograms';
import { EXERCISES } from '../data/exercises';
import '../styles.css';

function Gallery() {
  const names = Object.fromEntries(EXERCISES.filter(e => e.pose).map(e => [e.pose!, e.name.zh]));
  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', gap: 16 }}>
        <BodyMap view="front" highlight={[]} />
        <BodyMap view="back" highlight={[]} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
        {Object.keys(POSES).map(id => (
          <figure key={id} style={{ margin: 0, border: '1px solid #ddd', borderRadius: 8, padding: 4 }}>
            <Pictogram pose={id} label={id} />
            <figcaption style={{ fontSize: 11 }}>{id} {names[id] ?? ''}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <LangProvider>
    <Gallery />
  </LangProvider>
);
