import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Em produção o HTML vem pré-renderizado (SEO): apenas hidratamos.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
