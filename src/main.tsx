import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { AccountConfirmed } from '@/pages/AccountConfirmed';

import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {window.location.pathname.startsWith('/cuenta-confirmada') ? <AccountConfirmed /> : <App />}
  </StrictMode>,
);
