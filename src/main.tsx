import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { renderHead } from './lib/seo';
import { AppRoutes } from './routes/AppRoutes';
import legacy from './routes/legacy.json';
import './styles/index.css';

const root = document.getElementById('root')!;
const path = window.location.pathname.replace(/(.)\/+$/, '$1');
const moved = (legacy as Record<string, string>)[path];

const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
);

if (moved) {
  // Fallback for hosts without server redirects configured.
  window.location.replace(moved);
} else if (root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  document.head.insertAdjacentHTML('beforeend', renderHead(path));
  createRoot(root).render(app);
}
