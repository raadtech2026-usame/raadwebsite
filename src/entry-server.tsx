import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { Language } from './i18n/translations';

export { renderHead, LANG_PATH, SITE_URL } from './seo';

export function render(lang: Language): string {
  return renderToString(
    <StrictMode>
      <App initialLang={lang} />
    </StrictMode>
  );
}
