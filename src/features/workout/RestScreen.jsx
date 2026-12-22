import Button from '../../shared/ui/Button';

const formatTime = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export default function RestScreen({ timer, title, detail }) {
  return (
    <section className="flex min-h-screen-area flex-col bg-accent px-5 pb-5 text-on-accent">
      <div className="my-auto py-6">
        <p role="timer" className="text-center font-display text-timer">{formatTime(timer.seconds)}</p>
        <p className="mt-8 text-center text-body font-semibold">Descanso</p>
        <div className="mt-6 h-2 rounded-full bg-on-accent/30">
          <div className="h-full rounded-full bg-on-accent" style={{ width: `${timer.progress * 100}%` }} />
        </div>
      </div>
      <p className="text-body">{title}</p>
      <p className="font-display text-title">{detail}</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button variant="outline" size="lg" onClick={() => timer.extend(30)}>+30 s</Button>
        <Button size="lg" className="bg-white text-accent!" onClick={timer.stop}>Saltar</Button>
      </div>
    </section>
  );
}
