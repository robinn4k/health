import { storage } from '../storage/storage';
import { usePersistentState } from './usePersistentState';

export function useNotes() {
  const [notes, setNotes] = usePersistentState(storage.loadNotes, storage.saveNotes);

  function updateNote(key, text) {
    setNotes(prev => {
      const next = { ...prev };
      if (text.trim()) next[key] = text;
      else delete next[key];
      return next;
    });
  }

  return { get: (key) => notes[key] || '', update: updateNote };
}
