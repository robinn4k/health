import { createContext, use, useEffect, useRef, useState } from 'react';
import { storage } from '../storage/storage';
import Button from '../ui/Button';
import { createSyncEngine } from './syncEngine';

const UPLOAD_DELAY = 1500;
const MIN_REFRESH = 60 * 1000;

const CloudContext = createContext(null);

function signInError(error) {
  switch (error?.code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return null;
    case 'auth/popup-blocked':
      return 'El navegador ha bloqueado la ventana de Google. Permítela y vuelve a intentarlo.';
    case 'auth/network-request-failed':
      return 'No hay conexión. Inténtalo cuando tengas internet.';
    default:
      return 'No se ha podido iniciar sesión. Inténtalo de nuevo.';
  }
}

// Pide iniciar sesión y mantiene los datos sincronizados. Con la sesión ya
// iniciada en este dispositivo, la app abre también sin conexión.
export default function CloudGate({ newcomerRoutine, children }) {
  const [firebase, setFirebase] = useState(null);
  const [user, setUser] = useState(undefined); // undefined: aún no se sabe
  const [access, setAccess] = useState('checking'); // checking | ready | offline
  const [message, setMessage] = useState(null);
  const [sync, setSync] = useState('syncing'); // syncing | synced | pending
  const [attempt, setAttempt] = useState(0);
  const lastRefresh = useRef(0);

  useEffect(() => {
    let isCurrent = true;
    let unsubscribe;
    import('./firebase').then(module => {
      if (!isCurrent) return;
      setFirebase(module);
      unsubscribe = module.onUser(next => {
        // Al salir se olvida el acceso: quien entre después puede ser otra persona.
        if (!next) setAccess('checking');
        setUser(next);
      });
    }, () => { if (isCurrent) setAccess('offline'); });
    return () => { isCurrent = false; unsubscribe?.(); };
  }, [attempt]);

  useEffect(() => {
    if (!firebase || !user) return;
    let isCurrent = true;
    let timer;
    const engine = createSyncEngine({ storage, remote: firebase, uid: user.uid, newcomerRoutine });
    setAccess(engine.isKnownDevice() ? 'ready' : 'checking');

    async function run(task) {
      setSync('syncing');
      try {
        await task();
        if (!isCurrent) return;
        setAccess('ready');
        setSync('synced');
      } catch (error) {
        if (!isCurrent) return;
        if (error?.code === 'permission-denied') {
          setMessage(`${user.email} no tiene acceso. Pide que añadan ese correo o entra con otra cuenta.`);
          firebase.logOut();
          return;
        }
        setSync('pending');
        setAccess(prev => (prev === 'ready' ? prev : 'offline'));
      }
    }

    function refresh() {
      if (document.visibilityState !== 'visible' || Date.now() - lastRefresh.current < MIN_REFRESH) return;
      lastRefresh.current = Date.now();
      run(engine.syncAll);
    }

    lastRefresh.current = Date.now();
    run(engine.syncAll);
    const stopListening = storage.onLocalChange(() => {
      clearTimeout(timer);
      timer = setTimeout(() => run(engine.pushChanges), UPLOAD_DELAY);
    });
    const onOnline = () => run(engine.syncAll);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('online', onOnline);
    return () => {
      isCurrent = false;
      engine.stop();
      clearTimeout(timer);
      stopListening();
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('online', onOnline);
    };
  }, [firebase, user, attempt, newcomerRoutine]);

  async function handleLogIn() {
    setMessage(null);
    try {
      await firebase.logIn();
    } catch (error) {
      setMessage(signInError(error));
    }
  }

  if (user && access === 'ready') {
    return <CloudContext value={{ sync, email: user.email, logOut: firebase.logOut }}>{children}</CloudContext>;
  }

  if (access === 'offline') {
    return (
      <GateScreen text="La primera vez hace falta conexión para comprobar tu cuenta.">
        <Button variant="primary" size="lg" onClick={() => { setAccess('checking'); setAttempt(n => n + 1); }}>Reintentar</Button>
      </GateScreen>
    );
  }

  if (user === null) {
    return (
      <GateScreen text={message ?? 'Inicia sesión para ver tus datos y guardarlos en la nube.'}>
        <Button variant="primary" size="lg" onClick={handleLogIn}>Continuar con Google</Button>
      </GateScreen>
    );
  }

  return <GateScreen text="Cargando tus datos…" />;
}

function GateScreen({ text, children }) {
  return (
    <main className="min-h-dvh max-w-app mx-auto flex flex-col justify-center gap-5 px-5">
      <h1 className="font-display text-figure text-accent-text">Plan Fitness</h1>
      <p role="status" className="text-body text-muted wrap-anywhere">{text}</p>
      {children}
    </main>
  );
}

const SYNC_TEXT = {
  syncing: 'Guardando en la nube…',
  synced: 'Guardado en la nube.',
  pending: 'Guardado en el móvil. Se subirá cuando haya conexión.',
};

// No muestra nada si la nube no está configurada.
export function AccountPanel() {
  const cloud = use(CloudContext);
  if (!cloud) return null;
  return (
    <section>
      <h3 className="text-body font-semibold mb-2">Cuenta</h3>
      <p className="text-small wrap-anywhere">{cloud.email}</p>
      <p className="text-small text-muted mb-3">{SYNC_TEXT[cloud.sync]}</p>
      <Button className="w-full" onClick={cloud.logOut}>Cerrar sesión</Button>
    </section>
  );
}
