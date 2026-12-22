import { createBackup } from './backup';
import { storage } from './storage';

// En el iPhone abre el menú de compartir («Guardar en Archivos»); si no se puede, descarga.
export async function shareBackup() {
  const now = new Date();
  const name = `plan-fitness-${now.toISOString().slice(0, 10)}.json`;
  const file = new File([createBackup(storage.loadAll(), now)], name, { type: 'application/json' });

  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  const url = URL.createObjectURL(file);
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
