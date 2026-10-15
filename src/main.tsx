import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { LangProvider } from './i18n';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </StrictMode>
);

// 生产环境注册离线缓存（开发环境不注册，避免缓存干扰热更新）。
// 尽早注册：首次访问时 Service Worker 即预缓存全部构建文件，无需第二次在线刷新即可离线使用。
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).catch(() => {
    /* 注册失败不影响在线使用 */
  });
}
