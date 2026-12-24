import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { initAnalytics } from './utils/analytics';
import './styles.css';

const container = document.getElementById('root');
const tree = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Prerendered routes arrive with markup in #root; fall back to a fresh render
// when the shell was served for an unknown path.
if (container.hasChildNodes()) hydrateRoot(container, tree);
else createRoot(container).render(tree);

initAnalytics();
