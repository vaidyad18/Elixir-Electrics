import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { AppRoutes } from './routes/AppRoutes';

export { getPageMeta, renderHead } from './lib/seo';
export { siteUrl } from './lib/site';
export { default as legacy } from './routes/legacy.json';
export { allPaths } from './routes/paths';

export const renderApp = (path: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );
