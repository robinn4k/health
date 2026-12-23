import { useState } from 'react';
import { WorkoutIcon } from '../../shared/ui/icons';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const imageUrl = (id, type) => `${import.meta.env.BASE_URL}ejercicios/${id}.${type}`;

// Animación del ejercicio o, si se ha pedido menos movimiento, la foto fija.
export default function ExerciseImage({ exercise, className = '' }) {
  const [hasFailed, setHasFailed] = useState(false);

  if (!exercise.media || hasFailed) {
    return (
      <div className={`grid aspect-square place-items-center rounded-card bg-surface text-muted ${className}`}>
        <span className="grid justify-items-center gap-1 text-label"><WorkoutIcon size={36} />Sin imagen</span>
      </div>
    );
  }
  return (
    <figure className={className}>
      <picture>
        <source media={REDUCED_MOTION} srcSet={imageUrl(exercise.id, 'jpg')} />
        <img
          src={imageUrl(exercise.id, 'gif')} alt="" width="180" height="180"
          onError={() => setHasFailed(true)}
          className="aspect-square w-full rounded-card bg-white"
        />
      </picture>
      <figcaption className="mt-1 text-right text-label text-muted">© Gym visual</figcaption>
    </figure>
  );
}

// Foto fija y pequeña, para las listas.
export function ExerciseThumb({ exercise }) {
  const [hasFailed, setHasFailed] = useState(false);
  const className = 'size-16 shrink-0 rounded-control';

  if (!exercise.media || hasFailed) {
    return <span className={`grid place-items-center bg-surface text-muted ${className}`}><WorkoutIcon size={24} /></span>;
  }
  return (
    <img
      src={imageUrl(exercise.id, 'jpg')} alt="" width="64" height="64" loading="lazy"
      onError={() => setHasFailed(true)}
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
