import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Activate non-render-blocking font stylesheets without inline event handlers (CSP-safe)
document.querySelectorAll('link[data-async-font]').forEach((link) => {
  link.media = 'all';
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
