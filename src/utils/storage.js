// Centralized, safe localStorage helpers used across the application.
import { recordKeyAttempt } from "./typingCalculations";

export const STORAGE_KEYS = {
  progress: "typingGameProgress",
  settings: "typingSettings",
  weakKeys: "typing-weak-key-stats",
};

const DASHBOARD_EVENT = "typing-dashboard-updated";

export const readJSON = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    console.error(`Could not read "${key}" from localStorage:`, error);
    return fallback;
  }
};

export const writeJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    if (key === STORAGE_KEYS.progress || key === STORAGE_KEYS.weakKeys) {
      window.dispatchEvent(new CustomEvent(DASHBOARD_EVENT));
    }
    return true;
  } catch (error) {
    console.error(`Could not save "${key}" to localStorage:`, error);
    return false;
  }
};

export const removeStoredValue = (key) => {
  try {
    localStorage.removeItem(key);
    if (key === STORAGE_KEYS.progress || key === STORAGE_KEYS.weakKeys) {
      window.dispatchEvent(new CustomEvent(DASHBOARD_EVENT));
    }
    return true;
  } catch (error) {
    console.error(`Could not remove "${key}" from localStorage:`, error);
    return false;
  }
};

export const getTypingProgress = () =>
  readJSON(STORAGE_KEYS.progress, { completedLessonIds: [], sessions: [] });

export const getCompletedLessonIds = () => {
  const progress = getTypingProgress();
  return Array.isArray(progress.completedLessonIds)
    ? progress.completedLessonIds
    : [];
};

export const saveCompletedLesson = (lessonId) => {
  if (lessonId === undefined || lessonId === null) return false;
  const progress = getTypingProgress();
  const completedLessonIds = Array.isArray(progress.completedLessonIds)
    ? progress.completedLessonIds
    : [];

  if (completedLessonIds.includes(lessonId)) return true;

  return writeJSON(STORAGE_KEYS.progress, {
    ...progress,
    completedLessonIds: [...completedLessonIds, lessonId],
  });
};

export const saveTypingSession = (result, details = {}) => {
  const progress = getTypingProgress();
  const sessions = Array.isArray(progress.sessions) ? progress.sessions : [];
  const correct = Number(result?.correct ?? result?.correctCharacters ?? 0);
  const total = Number(result?.total ?? result?.totalCharacters ?? 0);
  const errors = Number(result?.errors ?? Math.max(0, total - correct));
  const passed = Boolean(details.passed ?? result?.passed);
  const xp = Math.max(0, Math.floor(correct / 10)) + (passed ? 20 : 0);

  const session = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: new Date().toISOString(),
    type: details.type || "practice",
    title: details.title || "Typing practice",
    lessonId: details.lessonId ?? null,
    correct,
    total,
    errors,
    wpm: Number(result?.wpm ?? result?.netWpm ?? 0),
    accuracy: Number(result?.accuracy ?? 0),
    elapsedSeconds: Number(result?.elapsedTime ?? result?.elapsedSeconds ?? 0),
    passed,
    xp,
  };

  return writeJSON(STORAGE_KEYS.progress, {
    ...progress,
    sessions: [...sessions, session].slice(-100),
    totalXp: Number(progress.totalXp || 0) + xp,
  });
};

export const recordTypingKey = (letter, isCorrect) => {
  const stats = readJSON(STORAGE_KEYS.weakKeys, {});
  const updated = recordKeyAttempt(stats, letter, isCorrect);
  return writeJSON(STORAGE_KEYS.weakKeys, updated);
};

export const getTypingSessions = () => {
  const sessions = getTypingProgress().sessions;
  return Array.isArray(sessions) ? sessions : [];
};

export const subscribeToDashboard = (callback) => {
  window.addEventListener(DASHBOARD_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(DASHBOARD_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
};
