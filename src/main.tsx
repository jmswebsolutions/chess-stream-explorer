import ReactDOM from 'react-dom/client';
import React from 'react';
import App from './App';
import './index.css';
import './i18n/config';

// Enable strict mode for better error detection
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
