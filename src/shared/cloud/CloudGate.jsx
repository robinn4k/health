import { createContext, use, useEffect, useRef, useState } from 'react';
import { storage } from '../storage/storage';
import Button from '../ui/Button';
import { GOLD } from '../ui/palettes';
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
export default function CloudGate({ children }) {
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
      unsubscribe = module.onUser(next => setUser(next));
    }, () => { if (isCurrent) setAccess('offline'); });
    return () => { isCurrent = false; unsubscribe?.(); };
  }, [attempt]);

  useEffect(() => {
    if (!firebase || !user) return;
    let isCurrent = true;
    let timer;
    const engine = createSyncEngine({ storage, remote: firebase, uid: user.uid });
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
          setMessage('Esta cuenta de Google no tiene acceso a la app.');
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
      clearTimeout(timer);
      stopListening();
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('online', onOnline);
    };
  }, [firebase, user, attempt]);

  async function handleLogIn() {
    setMessage(null);
    try {
      await firebase.logIn();
    } catch (error) {
      setMessage(signInError(error));
    }
  }

  if (user && access === 'ready') {
    return <CloudContext value={{ sync, logOut: firebase.logOut }}>{children}</CloudContext>;
  }

  if (access === 'offline') {
    return (
      <GateScreen text="La primera vez hace falta conexión para comprobar tu cuenta.">
        <GateButton onClick={() => { setAccess('checking'); setAttempt(n => n + 1); }}>REINTENTAR</GateButton>
      </GateScreen>
    );
  }

  if (user === null) {
    return (
      <GateScreen text={message ?? 'Inicia sesión para ver tus datos y guardarlos en la nube.'}>
        <GateButton onClick={handleLogIn}>CONTINUAR CON GOOGLE</GateButton>
      </GateScreen>
    );
  }

  return <GateScreen text="Cargando tus datos…" />;
}

function GateScreen({ text, children }) {
  return (
    <main className="relative z-[1] min-h-dvh flex flex-col items-center justify-center gap-6 px-8 text-center">
      <h1 className="font-display text-[32px] font-extrabold" style={{ color: 'var(--gold)' }}>Plan Fitness</h1>
      <p role="status" className="text-[15px] max-w-[320px]" style={{ color: 'var(--text2)' }}>{text}</p>
      {children}
    </main>
  );
}

function GateButton({ onClick, children }) {
  return (
    <Button palette={GOLD} onClick={onClick} className="px-6 min-h-[48px] font-semibold">
      <span className="text-[13px]">{children}</span>
    </Button>
  );
}

const SYNC_TEXT = {
  syncing: 'Guardando en la nube…',
  synced: 'Guardado en la nube',
  pending: 'Guardado en el móvil · se subirá cuando haya conexión',
};

// No muestra nada si la nube no está configurada.
export function AccountFooter() {
  const cloud = use(CloudContext);
  if (!cloud) return null;
  return (
    <div className="text-center px-5 pb-6">
      <p className="text-[13px] mb-2" style={{ color: 'var(--text2)' }}>{SYNC_TEXT[cloud.sync]}</p>
      <Button onClick={cloud.logOut} className="px-5 min-h-[44px]">CERRAR SESIÓN</Button>
    </div>
  );
}
