import Button from '../../shared/ui/Button';

const formatTime = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

// Cuenta atrás en rojo. Al acabar, unos segundos con los colores cambiados.
export default function RestScreen({ timer, title, detail }) {
  const { isOver } = timer;
  return (
    <section className={`flex min-h-screen-area flex-col px-5 pb-5 wide:fixed wide:inset-y-0 wide:right-0 wide:left-rail wide:grid wide:grid-cols-2 wide:items-center wide:gap-10 wide:px-10 ${isOver ? 'bg-plate text-on-plate' : 'bg-accent text-on-accent'}`}>
      <div className="my-auto py-6">
        {isOver ? (
          <div role="alert">
            <p className="text-center font-display text-timer">¡Ya!</p>
            <p className="mt-8 text-center text-body font-semibold">Descanso terminado</p>
          </div>
        ) : (
          <>
            <p role="timer" className="text-center font-display text-timer">{formatTime(timer.seconds)}</p>
            <p className="mt-8 text-center text-body font-semibold">Descanso</p>
            <div className="mt-6 h-2 rounded-full bg-on-accent/30">
              <div className="h-full rounded-full bg-on-accent" style={{ width: `${timer.progress * 100}%` }} />
            </div>
          </>
        )}
      </div>
      <div className="wide:max-w-app">
        <p className="text-body">{title}</p>
        <p className="font-display text-title">{detail}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="outline" size="lg" onClick={() => (isOver ? timer.start(30) : timer.extend(30))}>+30 s</Button>
          <Button size="lg" variant={isOver ? 'accent' : 'secondary'} className={isOver ? '' : 'bg-white text-accent!'} onClick={timer.stop}>{isOver ? 'Seguir' : 'Saltar'}</Button>
        </div>
      </div>
    </section>
  );
}
