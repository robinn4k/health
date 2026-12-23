import { useEffect, useState } from 'react';
import { WorkoutIcon } from '../../shared/ui/icons';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const imageUrl = (id, type) => `${import.meta.env.BASE_URL}ejercicios/${id}.${type}`;

const RETRIES = [2000, 8000];

// Si una imagen no llega, se vuelve a pedir: dos veces, y otra al recuperar la
// conexión. `key` es para la etiqueta de la imagen: al cambiar, la pide de nuevo.
function useRetry() {
  const [{ tries, hasFailed }, setState] = useState({ tries: 0, hasFailed: false });

  useEffect(() => {
    if (!hasFailed) return;
    const retry = () => setState({ tries: tries + 1, hasFailed: false });
    const wait = tries < RETRIES.length && setTimeout(retry, RETRIES[tries]);
    window.addEventListener('online', retry);
    return () => {
      clearTimeout(wait);
      window.removeEventListener('online', retry);
    };
  }, [tries, hasFailed]);

  return { key: tries, hasFailed, onError: () => setState({ tries, hasFailed: true }) };
}

// Animación del ejercicio o, si se ha pedido menos movimiento, la foto fija.
export default function ExerciseImage({ exercise, className = '' }) {
  const { key, hasFailed, onError } = useRetry();

  if (!exercise.media || hasFailed) {
    return (
      <div className={`grid aspect-square place-items-center rounded-card bg-surface text-muted ${className}`}>
        <span className="grid justify-items-center gap-1 text-label"><WorkoutIcon size={36} />Sin imagen</span>
      </div>
    );
  }
  return (
    <figure className={className}>
      <picture key={key}>
        <source media={REDUCED_MOTION} srcSet={imageUrl(exercise.id, 'jpg')} />
        <img
          src={imageUrl(exercise.id, 'gif')} alt="" width="180" height="180"
          onError={onError}
          className="aspect-square w-full rounded-card bg-white"
        />
      </picture>
      <figcaption className="mt-1 text-right text-label text-muted">© Gym visual</figcaption>
    </figure>
  );
}

// Foto fija y pequeña, para las listas.
export function ExerciseThumb({ exercise }) {
  const { key, hasFailed, onError } = useRetry();
  const className = 'size-16 shrink-0 rounded-control';

  if (!exercise.media || hasFailed) {
    return <span className={`grid place-items-center bg-surface text-muted ${className}`}><WorkoutIcon size={24} /></span>;
  }
  return (
    <img
      key={key}
      src={imageUrl(exercise.id, 'jpg')} alt="" width="64" height="64" loading="lazy"
      onError={onError}
      className={`bg-white ${className}`}
    />
  );
}

export function ImageCredit() {
  return (
    <p className="text-center text-label text-muted">
      Animación: <a href="https://gymvisual.com/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline">gymvisual.com</a>
    </p>
  );
}

// Deja estas imágenes en la caché, para el gimnasio sin cobertura.
export function preloadImages(exercises) {
  const type = window.matchMedia(REDUCED_MOTION).matches ? 'jpg' : 'gif';
  for (const { id, media } of exercises) {
    if (media) new Image().src = imageUrl(id, type);
  }
}
