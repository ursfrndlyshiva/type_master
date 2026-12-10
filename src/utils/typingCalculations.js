export const calculateTypingResults = ({
  correctCharacters = 0,
  totalCharacters = 0,
  elapsedSeconds = 0,
}) => {
  const minutes = elapsedSeconds / 60;

  const errors = Math.max(
    0,
    totalCharacters - correctCharacters
  );

  const accuracy =
    totalCharacters > 0
      ? (correctCharacters / totalCharacters) * 100
      : 100;

  const grossWpm =
    minutes > 0
      ? totalCharacters / 5 / minutes
      : 0;

  // Net WPM = Gross WPM - error penalty
  const netWpm =
    minutes > 0
      ? Math.max(0, grossWpm - errors / minutes)
      : 0;

  return {
    correctCharacters,
    totalCharacters,
    errors,
    accuracy: Number(accuracy.toFixed(2)),
    grossWpm: Number(grossWpm.toFixed(2)),
    netWpm: Number(netWpm.toFixed(2)),
    elapsedSeconds,
  };
};


// Use this for live typing statistics
export const calculateTypingStats = ({
  correct = 0,
  errors = 0,
  total = 0,
  elapsedSeconds = 0,
}) => {
  return calculateTypingResults({
    correctCharacters: correct,
    totalCharacters: total,
    elapsedSeconds,
  });
};


export const checkLessonPass = (results, lesson) => {
  const requiredWpm = Number(lesson?.targetWpm ?? 30);
  const requiredAccuracy = Number(lesson?.minAccuracy ?? 95);

  // Accept the WPM field returned by VirtualKeyboard
  const actualWpm = Number(
    results?.wpm ?? results?.netWpm ?? 0
  );

  const actualAccuracy = Number(
    results?.accuracy ?? 0
  );

  // Must complete the entire passage
  const completionPassed = results?.completed === true;

  // Check speed
  const speedPassed = actualWpm >= requiredWpm;

  // Check accuracy
  const accuracyPassed = actualAccuracy >= requiredAccuracy;

  const passed =
    completionPassed &&
    speedPassed &&
    accuracyPassed;

  return {
    passed,
    status: passed ? "PASSED" : "FAILED",

    completionPassed,
    speedPassed,
    accuracyPassed,

    actualWpm,
    actualAccuracy,

    requiredWpm,
    requiredAccuracy,
  };
};


// Shared A-Z key statistics helpers for WeakKeyDetection and future reports.
export const createEmptyKeyStats = (letters = "abcdefghijklmnopqrstuvwxyz") =>
  Object.fromEntries(
    [...letters].map((letter) => [
      letter,
      { attempts: 0, correct: 0, errors: 0 },
    ])
  );

export const recordKeyAttempt = (stats, letter, isCorrect) => {
  const key = String(letter || "").toLowerCase();
  if (!/^[a-z]$/.test(key)) return stats;

  const current = stats[key] || { attempts: 0, correct: 0, errors: 0 };

  return {
    ...stats,
    [key]: {
      attempts: current.attempts + 1,
      correct: current.correct + (isCorrect ? 1 : 0),
      errors: current.errors + (isCorrect ? 0 : 1),
    },
  };
};

export const getKeyAccuracy = (letter, stats = {}) => {
  const item = stats[String(letter || "").toLowerCase()];
  if (!item || !item.attempts) return null;
  return Math.round((item.correct / item.attempts) * 100);
};

export const findWeakKeys = (
  stats = {},
  { minimumAttempts = 2, accuracyThreshold = 90, fallbackCount = 3 } = {}
) => {
  const analyzed = Object.entries(stats)
    .map(([letter, item]) => ({
      letter,
      attempts: item.attempts || 0,
      correct: item.correct || 0,
      errors: item.errors || 0,
      accuracy: item.attempts
        ? Math.round((item.correct / item.attempts) * 100)
        : 100,
    }))
    .filter((item) => item.attempts >= minimumAttempts)
    .sort((a, b) => a.accuracy - b.accuracy);

  const belowThreshold = analyzed.filter(
    (item) => item.accuracy < accuracyThreshold
  );

  return belowThreshold.length
    ? belowThreshold
    : analyzed.slice(0, fallbackCount);
};
