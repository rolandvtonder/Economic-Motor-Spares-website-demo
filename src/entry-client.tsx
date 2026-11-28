import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App';
import {findRoute} from './routes';
import './index.css';

// The pinned home stage depends on scroll position; always start at the top
// unless the visitor followed a #link.
if ('scrollRestoration' in history && !location.hash) history.scrollRestoration = 'manual';

const route = findRoute(location.pathname);
const root = document.getElementById('root')!;
const tree = (
  <StrictMode>
    <App route={route} />
  </StrictMode>
);

// Built pages arrive prerendered: hydrate them. The dev server serves an
// empty shell: render into it and set the title so tabs read correctly.
if (root.firstElementChild) {
  hydrateRoot(root, tree);
} else {
  document.title = route.title;
  createRoot(root).render(tree);
}
