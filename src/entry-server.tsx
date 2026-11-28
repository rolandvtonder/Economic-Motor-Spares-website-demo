import {StrictMode} from 'react';
import {renderToString} from 'react-dom/server';
import App from './App';
import {notFound, routes, type Route} from './routes';
import {renderHead} from './seo';
import {SITE_URL} from './content';

/** Used only at build time by scripts/prerender.mjs. */
export function render(route: Route) {
  const html = renderToString(
    <StrictMode>
      <App route={route} />
    </StrictMode>,
  );
  return {html, head: renderHead(route)};
}

export {notFound, routes, SITE_URL};
