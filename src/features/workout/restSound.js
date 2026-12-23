// Aviso de fin de descanso, generado aquí para que suene sin conexión.
const NOTES = [{ at: 0, hz: 880 }, { at: 0.22, hz: 880 }, { at: 0.44, hz: 1320 }];
const LENGTH = 0.18;
const VOLUME = 0.5;

let context = null;

// Safari solo deja sonar tras un toque: hay que llamarla desde uno.
export function prepareSound() {
  try {
    // Que no corte la música que esté sonando.
    if (navigator.audioSession) navigator.audioSession.type = 'ambient';
    context ??= new AudioContext();
    context.resume().catch(() => {});
  } catch {
    // Sin sonido, el cambio de color avisa igual.
  }
}

export async function playRestSound() {
  if (!context) return;
  try {
    await context.resume();
    for (const { at, hz } of NOTES) {
      const start = context.currentTime + at;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = hz;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(VOLUME, start + 0.01);
      gain.gain.linearRampToValueAtTime(0, start + LENGTH);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + LENGTH);
    }
  } catch {
    // Igual que arriba.
  }
}
