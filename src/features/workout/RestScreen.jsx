import { useLayoutEffect, useRef } from 'react';
import Button from '../../shared/ui/Button';
import { formatRest } from './restClock';

// Cuenta atrás sobre negro, en los dos temas. Al acabar, unos segundos en rojo.
export default function RestScreen({ timer, title, detail }) {
  const { isOver } = timer;

  // Para que las barras de Safari cojan el mismo color (globals.css).
  useLayoutEffect(() => {
    const { dataset } = document.documentElement;
    dataset.rest = isOver ? 'over' : 'running';
    return () => { delete dataset.rest; };
  }, [isOver]);

  return (
    <section className={`flex min-h-screen-area flex-col px-5 pb-5 wide:fixed wide:inset-y-0 wide:right-0 wide:left-rail wide:grid wide:grid-cols-2 wide:items-center wide:gap-10 wide:px-10 ${isOver ? 'bg-accent text-on-accent' : 'bg-rest text-on-rest'}`}>
      {/* El mismo color hasta los bordes, también detrás del menú. */}
      <div className={`fixed inset-0 -z-1 ${isOver ? 'bg-accent' : 'bg-rest'}`} />
      <div className={`fixed inset-x-0 top-0 z-50 h-safe-top ${isOver ? 'bg-accent' : 'bg-rest'}`} />
      <div className="my-auto py-6">
        {isOver ? (
          <div role="alert">
            <p className="text-center font-display text-timer">¡Ya!</p>
            <p className="mt-8 text-center text-body font-semibold">Descanso terminado</p>
          </div>
        ) : (
          <Countdown endsAt={timer.endsAt} total={timer.total} />
        )}
      </div>
      <div className="wide:max-w-app">
        <p className="text-body">{title}</p>
        <p className="font-display text-title">{detail}</p>
        <div className="mt-5 flex justify-between wide:justify-start wide:gap-6">
          <Button className="size-22 bg-rest-fill! text-on-rest!" onClick={() => (isOver ? timer.start(30) : timer.extend(30))}>+30 s</Button>
          <Button className={`size-22 ${isOver ? 'bg-white! text-accent!' : 'bg-accent! text-on-accent!'}`} onClick={isOver ? timer.stop : timer.skip}>{isOver ? 'Seguir' : 'Saltar'}</Button>
        </div>
      </div>
    </section>
  );
}

// Escribe directamente en la página: con estado, React repasaría la pantalla de
// Entreno en cada fotograma.
function Countdown({ endsAt, total }) {
  const clock = useRef(null);
  const bar = useRef(null);

  // De maquetación, para que se detenga antes de que el reloj salga de la página.
  useLayoutEffect(() => {
    let frame;
    const draw = () => {
      const left = endsAt - Date.now();
      clock.current.textContent = formatRest(left);
      bar.current.style.transform = `scaleX(${Math.min(1, Math.max(0, left / total))})`;
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [endsAt, total]);

  return (
    <>
      <p ref={clock} role="timer" className="whitespace-nowrap text-center text-clock font-extralight tracking-tight" />
      <p className="mt-8 text-center text-body font-semibold">Descanso</p>
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-on-rest/20">
        <div ref={bar} className="h-full origin-left bg-accent" />
      </div>
    </>
  );
}
