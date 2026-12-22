import { Component } from 'react';
import { shareBackup } from '../storage/shareBackup';
import Button from './Button';

// Si una pantalla falla, los datos siguen guardados y se pueden sacar. Con
// `fallback` solo se sustituye la parte que ha fallado.
export default class ErrorBoundary extends Component {
  state = { hasFailed: false };

  static getDerivedStateFromError() {
    return { hasFailed: true };
  }

  render() {
    if (!this.state.hasFailed) return this.props.children;
    if (this.props.fallback) return this.props.fallback;
    return (
      <main className="min-h-dvh max-w-app mx-auto flex flex-col justify-center gap-4 px-5">
        <h1 className="font-display text-hero">Algo ha fallado</h1>
        <p className="text-body text-muted">Tus datos siguen guardados en el móvil. Recarga la app; si vuelve a pasar, exporta una copia.</p>
        <Button variant="primary" size="lg" onClick={() => window.location.reload()}>Recargar</Button>
        <Button onClick={() => shareBackup().catch(() => {})}>Exportar mis datos</Button>
      </main>
    );
  }
}
