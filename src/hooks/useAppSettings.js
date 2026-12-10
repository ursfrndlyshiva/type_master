import { useCallback, useEffect, useState } from "react";
import { STORAGE_KEYS, readJSON, writeJSON } from "../utils/storage";

export const DEFAULT_APP_SETTINGS = {
  restrictErrors: false,
  autoScroll: true,
  showKeyboard: true,
  showFingerColors: true,
  showStats: true,
  testDuration: 60,
};

export const useAppSettings = () => {
  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_APP_SETTINGS,
    ...readJSON(STORAGE_KEYS.settings, {}),
  }));

  useEffect(() => {
    writeJSON(STORAGE_KEYS.settings, settings);
  }, [settings]);

  const updateSetting = useCallback((key, value) => {
    setSettings((current) => ({ ...current, [key]: value }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings({ ...DEFAULT_APP_SETTINGS });
  }, []);

  return { settings, updateSetting, resetSettings };
};
