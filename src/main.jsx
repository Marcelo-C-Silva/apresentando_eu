import React from 'react';
import { createRoot } from 'react-dom/client';
import '@sakun/system.css';
import './styles/main.css';
import { Analytics } from '@vercel/analytics/react';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Analytics />
  </React.StrictMode>,
);
