import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/globals.css';
import App from './app/App';
import { STARTER } from './features/routine/routine';
import CloudGate from './shared/cloud/CloudGate';
import { storage } from './shared/storage/storage';
import { setTheme } from './shared/theme';
import ErrorBoundary from './shared/ui/ErrorBoundary';

// Sin configuración de Firebase la app funciona solo en el dispositivo.
const app = import.meta.env.VITE_FIREBASE_CONFIG ? <CloudGate newcomerRoutine={STARTER}><App /></CloudGate> : <App />;

// Antes del primer render, para que no se vea un destello del otro tema.
setTheme(storage.loadSettings().theme);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      {app}
    </ErrorBoundary>
  </StrictMode>
);

// Register service worker with auto-update
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).then(reg => {
      // Check for updates every 60 seconds
      const checkForUpdate = () => { reg.update().catch(() => {}); }; // sin conexión falla, y no pasa nada
      setInterval(checkForUpdate, 60 * 1000);
      // En el iPhone la app vuelve de segundo plano sin recargarse
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkForUpdate();
      });

      reg.addEventListener('updatefound', () => {
        const newSW = reg.installing;
        newSW.addEventListener('statechange', () => {
          if (newSW.state === 'activated') {
            // New version ready — reload to use it
            window.location.reload();
          }
        });
      });
    });
  });
}
