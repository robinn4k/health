import { useRef, useState } from 'react';
import { playRestSound, prepareSound } from '../workout/restSound';
import { AccountPanel } from '../../shared/cloud/CloudGate';
import { countData, parseBackup } from '../../shared/storage/backup';
import { shareBackup } from '../../shared/storage/shareBackup';
import { REST_OPTIONS, storage } from '../../shared/storage/storage';
import BottomSheet from '../../shared/ui/BottomSheet';
import Button from '../../shared/ui/Button';
import SegmentedToggle from '../../shared/ui/SegmentedToggle';

const THEME_OPTIONS = [
  { value: 'auto', label: 'Automático' },
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
];
const REST_TOGGLE = REST_OPTIONS.map(value => ({ value, label: `${value} s` }));

const SOUND_OPTIONS = [{ value: true, label: 'Con sonido' }, { value: false, label: 'Sin sonido' }];

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const describe = (data) => {
  const { sessions, notes } = countData(data);
  return `${plural(sessions, 'entreno', 'entrenos')} y ${plural(notes, 'nota', 'notas')}`;
};

export default function SettingsSheet({ settings, onClose }) {
  // Al activarlo suena una vez, para saber cómo es.
  function handleSound(sound) {
    settings.update({ sound });
    if (!sound) return;
    prepareSound();
    playRestSound();
  }

  return (
    <BottomSheet title="Ajustes" onClose={onClose}>
      <div className="grid gap-6">
        <Group title="Aspecto">
          <SegmentedToggle label="Aspecto" options={THEME_OPTIONS} value={settings.theme} onChange={(theme) => settings.update({ theme })} />
        </Group>
        <Group title="Descanso entre series">
          <SegmentedToggle label="Descanso" options={REST_TOGGLE} value={settings.rest} onChange={(rest) => settings.update({ rest })} />
          <div className="mt-2">
            <SegmentedToggle label="Aviso al acabar el descanso" options={SOUND_OPTIONS} value={settings.sound} onChange={handleSound} />
          </div>
          <p className="mt-2 text-small text-muted">El aviso suena con la app abierta. En modo silencio puede que solo veas el cambio de color.</p>
        </Group>
        <BackupGroup />
        <AccountPanel />
      </div>
    </BottomSheet>
  );
}

function Group({ title, children }) {
  return (
    <section>
      <h3 className="text-body font-semibold mb-2">{title}</h3>
      {children}
    </section>
  );
}

function BackupGroup() {
  const input = useRef(null);
  const [backup, setBackup] = useState(null);
  const [message, setMessage] = useState(null);

  async function handleFile(e) {
    const file = e.target.files[0];
    e.target.value = ''; // permite volver a elegir el mismo archivo
    if (!file) return;
    setMessage(null);
    setBackup(null);
    const result = parseBackup(await file.text().catch(() => ''));
    if (result.error) setMessage({ isError: true, text: result.error });
    else setBackup(result);
  }

  function handleImport() {
    const isSaved = storage.importAll(backup.data);
    setBackup(null);
    setMessage(isSaved
      ? { text: 'Copia importada.' }
      : { isError: true, text: 'No hay espacio para importar la copia. Tus datos siguen como estaban.' });
  }

  async function handleExport() {
    setMessage(null);
    try {
      await shareBackup();
    } catch {
      setMessage({ isError: true, text: 'No se ha podido crear la copia.' });
    }
  }

  return (
    <Group title="Copia de tus datos">
      {backup ? (
        <div role="alertdialog" aria-label="Confirmar importación" className="rounded-card border-2 border-accent-text p-4">
          <p className="text-body font-semibold">¿Sustituir tus datos?</p>
          <p className="text-small text-muted mt-1">
            La copia{backup.exportedAt && ` del ${new Date(backup.exportedAt).toLocaleDateString('es-ES')}`} tiene {describe(backup.data)}.
            Se borrará lo que hay ahora: {describe(storage.loadSyncable())}.
          </p>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <Button onClick={() => setBackup(null)}>Cancelar</Button>
            <Button variant="accent" onClick={handleImport}>Sustituir</Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          <Button onClick={handleExport}>Exportar</Button>
          <Button onClick={() => input.current.click()}>Importar</Button>
        </div>
      )}
      <input ref={input} type="file" accept="application/json,.json" className="hidden" onChange={handleFile} />
      <p role="status" className={`text-small mt-2 ${message?.isError ? 'text-accent-text' : 'text-muted'}`}>
        {message?.text ?? 'Un archivo con tus entrenos, notas, rutina y ajustes.'}
      </p>
    </Group>
  );
}
