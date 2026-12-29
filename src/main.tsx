import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { langFromPath } from './seo';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App initialLang={langFromPath(window.location.pathname)} />
  </StrictMode>
);

// The production HTML already holds the page; in `npm run dev` it is empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
