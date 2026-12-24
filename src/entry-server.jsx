import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppLayout } from './App';

/** Renders one route to HTML for the prerender step. Browser-only work sits in effects. */
export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <AppLayout />
    </StaticRouter>
  );
}

export { ALL_PATHS } from './seo/routes';
export { getRouteMeta } from './seo/meta';
