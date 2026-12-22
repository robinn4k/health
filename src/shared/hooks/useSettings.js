import { useEffect } from 'react';
import { storage } from '../storage/storage';
import { setTheme } from '../theme';
import { usePersistentState } from './usePersistentState';

export function useSettings() {
  const [settings, setSettings] = usePersistentState(storage.loadSettings, storage.saveSettings);
  useEffect(() => setTheme(settings.theme), [settings.theme]);
  return { ...settings, update: (changes) => setSettings(prev => ({ ...prev, ...changes })) };
}
