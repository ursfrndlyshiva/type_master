
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  keyboardRows,
  fingerColors,
} from "../data/KeyboardData";

// =========================================
// HELPER: FIND VIRTUAL KEY
// =========================================

const findKey = (character) => {
  if (!character) return "";

  const searchCharacter = character.toLowerCase();

  for (const row of keyboardRows) {
    for (const key of row) {
      if (
        typeof key.value === "string" &&
        key.value.toLowerCase() === searchCharacter
      ) {
        return key.id;
      }

      if (
        Array.isArray(key.label) &&
        key.label.some(
          (item) =>
            String(item).toLowerCase() === searchCharacter
        )
      ) {
        return key.id;
      }

      if (
        typeof key.label === "string" &&
        key.label.toLowerCase() === searchCharacter
      ) {
        return key.id;
      }
    }
  }

  return "";
};

// =========================================
// VIRTUAL KEYBOARD COMPONENT
// =========================================

const VirtualKeyboard = ({
  text = "",
  duration = 60,

  restrictErrors = false,

  showFingerColors = true,
  showText = true,
  showStats = true,
  showKeyboard = true,
  autoScroll = true,

  minWpm = 30,
  minAccuracy = 95,

  onKeyCorrect,
  onProgress,
  onComplete,
  onKeyError,
}) => {
  // =========================================
  // STATES
  // =========================================

  const [index, setIndex] = useState(0);

  const [typedStatus, setTypedStatus] = useState([]);

  const [mistakeIndexes, setMistakeIndexes] = useState([]);

  const [pressedKey, setPressedKey] = useState("");
  const [errorKey, setErrorKey] = useState("");

  const [timeLeft, setTimeLeft] = useState(
    Math.max(1, Number(duration) || 60)
  );

  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const [stats, setStats] = useState({
    correct: 0,
    errors: 0,
    total: 0,
  });

  // =========================================
  // REFS
  // =========================================

  const indexRef = useRef(0);

  const statsRef = useRef({
    correct: 0,
    errors: 0,
    total: 0,
  });

  const typedStatusRef = useRef([]);
  const mistakeIndexesRef = useRef([]);

  const startTimeRef = useRef(null);
  const finishedRef = useRef(false);

  const errorTimeoutRef = useRef(null);

  const textRef = useRef(text);

  const durationRef = useRef(
    Math.max(1, Number(duration) || 60)
  );

  const restrictErrorsRef = useRef(restrictErrors);

  const currentCharacterRef = useRef(null);

  const callbacksRef = useRef({
    onProgress,
    onComplete,
    onKeyError,
    onKeyCorrect,
  });

  // =========================================
  // KEEP LATEST PROPS
  // =========================================

  textRef.current = text;

  durationRef.current = Math.max(
    1,
    Number(duration) || 60
  );

  restrictErrorsRef.current = restrictErrors;

  callbacksRef.current = {
    onProgress,
    onComplete,
    onKeyError,
    onKeyCorrect,
  };

  // =========================================
  // ELAPSED TIME
  // =========================================

  const getElapsedTime = useCallback(() => {
    if (!startTimeRef.current) return 0;

    return Math.max(
      0,
      (Date.now() - startTimeRef.current) / 1000
    );
  }, []);

  // =========================================
  // UPDATE STATISTICS
  // =========================================

  const updateStats = useCallback((updatedStats) => {
    statsRef.current = updatedStats;
    setStats(updatedStats);
  }, []);

  // =========================================
  // SEND PROGRESS
  // =========================================

  const sendProgress = useCallback(
    (currentStats) => {
      const elapsedSeconds = getElapsedTime();

      const accuracy =
        currentStats.total > 0
          ? Math.round(
              (currentStats.correct / currentStats.total) * 100
            )
          : 100;

      const wpm =
        elapsedSeconds > 0
          ? Math.round(
              currentStats.correct /
                5 /
                (elapsedSeconds / 60)
            )
          : 0;

      callbacksRef.current.onProgress?.({
        ...currentStats,
        accuracy,
        wpm,
        elapsedTime: elapsedSeconds,
      });
    },
    [getElapsedTime]
  );

  // =========================================
  // FINISH LESSON / TEST
  // =========================================

  const finishLesson = useCallback(
    (finalStats, completed) => {
      if (finishedRef.current) return;

      finishedRef.current = true;

      setFinished(true);
      setStarted(false);

      setPressedKey("");
      setErrorKey("");

      if (errorTimeoutRef.current) {
        clearTimeout(errorTimeoutRef.current);
        errorTimeoutRef.current = null;
      }

      const elapsedSeconds = getElapsedTime();

      const accuracy =
        finalStats.total > 0
          ? Math.round(
              (finalStats.correct / finalStats.total) * 100
            )
          : 100;

      const wpm =
        elapsedSeconds > 0
          ? Math.round(
              finalStats.correct /
                5 /
                (elapsedSeconds / 60)
            )
          : 0;

      const speedPassed = wpm >= minWpm;

      const accuracyPassed = accuracy >= minAccuracy;

      const completionPassed = completed === true;

      const passed =
        speedPassed &&
        accuracyPassed &&
        completionPassed;

      const results = {
        ...finalStats,

        wpm,
        accuracy,

        elapsedTime:
          Math.round(elapsedSeconds * 100) / 100,

        timeLeft: Math.max(
          0,
          Math.ceil(durationRef.current - elapsedSeconds)
        ),

        completed,

        speedPassed,
        accuracyPassed,
        completionPassed,

        passed,

        status: passed ? "PASSED" : "FAILED",
      };

      setTimeLeft(results.timeLeft);

      callbacksRef.current.onProgress?.(results);

      callbacksRef.current.onComplete?.(results);
    },
    [getElapsedTime, minWpm, minAccuracy]
  );

  // =========================================
  // TIMER
  // =========================================

  useEffect(() => {
    if (!started || finished) return;

    const timer = setInterval(() => {
      const elapsed = getElapsedTime();

      const remaining = Math.max(
        0,
        Math.ceil(durationRef.current - elapsed)
      );

      setTimeLeft(remaining);

      if (elapsed >= durationRef.current) {
        finishLesson(statsRef.current, false);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [started, finished, finishLesson, getElapsedTime]);

  // =========================================
  // KEY DOWN HANDLER
  // =========================================

  const handleKeyDown = useCallback(
    (event) => {
      if (finishedRef.current) return;

      // Ignore special and repeated keys
      if (
        event.key.length !== 1 ||
        event.repeat ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey
      ) {
        return;
      }

      event.preventDefault();

      const currentText = textRef.current;
      const currentIndex = indexRef.current;

      if (currentIndex >= currentText.length) return;

      const actual = event.key;
      const expected = currentText[currentIndex];

      const actualKeyId = findKey(actual);

      // Highlight pressed key
      setPressedKey(actualKeyId);

      // Start timer on first keypress
      if (!startTimeRef.current) {
        startTimeRef.current = Date.now();
        setStarted(true);
      }

      // =====================================
      // CORRECT KEY
      // =====================================

      if (actual === expected) {
        const updatedStats = {
          ...statsRef.current,
          correct: statsRef.current.correct + 1,
          total: statsRef.current.total + 1,
        };

        callbacksRef.current.onKeyCorrect?.({
          expected,
          actual,
          index: currentIndex,
        });

        updateStats(updatedStats);

        const updatedStatus = [
          ...typedStatusRef.current,
          "correct",
        ];

        typedStatusRef.current = updatedStatus;
        setTypedStatus(updatedStatus);

        const nextIndex = currentIndex + 1;

        indexRef.current = nextIndex;
        setIndex(nextIndex);

        // Clear temporary error highlight
        setErrorKey("");

        if (errorTimeoutRef.current) {
          clearTimeout(errorTimeoutRef.current);
          errorTimeoutRef.current = null;
        }

        // Permanent mistakes remain red
        sendProgress(updatedStats);

        if (nextIndex >= currentText.length) {
          finishLesson(updatedStats, true);
        }

        return;
      }

      // =====================================
      // INCORRECT KEY
      // =====================================

      const updatedStats = {
        ...statsRef.current,
        errors: statsRef.current.errors + 1,
        total: statsRef.current.total + 1,
      };

      updateStats(updatedStats);

      // =====================================
      // PERMANENT TEXT ERROR
      // =====================================

      if (!mistakeIndexesRef.current.includes(currentIndex)) {
        const updatedMistakes = [
          ...mistakeIndexesRef.current,
          currentIndex,
        ];

        mistakeIndexesRef.current = updatedMistakes;

        setMistakeIndexes(updatedMistakes);
      }

      // =====================================
      // TEMPORARY KEYBOARD ERROR
      // =====================================

      setErrorKey(actualKeyId);

      callbacksRef.current.onKeyError?.({
        expected,
        actual,
        index: currentIndex,
      });

      if (errorTimeoutRef.current) {
        clearTimeout(errorTimeoutRef.current);
      }

      errorTimeoutRef.current = setTimeout(() => {
        setErrorKey("");
        errorTimeoutRef.current = null;
      }, 400);

      sendProgress(updatedStats);

      // =====================================
      // RESTRICT ERRORS MODE
      // =====================================

      if (restrictErrorsRef.current) {
        // Do not advance on incorrect input
        return;
      }

      // =====================================
      // NORMAL MODE
      // =====================================

      const updatedStatus = [
        ...typedStatusRef.current,
        "error",
      ];

      typedStatusRef.current = updatedStatus;

      setTypedStatus(updatedStatus);

      const nextIndex = currentIndex + 1;

      indexRef.current = nextIndex;

      setIndex(nextIndex);

      if (nextIndex >= currentText.length) {
        finishLesson(updatedStats, true);
      }
    },
    [
      finishLesson,
      sendProgress,
      updateStats,
    ]
  );

  // =========================================
  // KEY UP HANDLER
  // =========================================

  const handleKeyUp = useCallback((event) => {
    const releasedKeyId = findKey(event.key);

    setPressedKey((current) => {
      if (current === releasedKeyId) {
        return "";
      }

      return current;
    });
  }, []);

  // =========================================
  // KEYBOARD EVENT LISTENERS
  // =========================================

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);

    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);

      window.removeEventListener("keyup", handleKeyUp);

      if (errorTimeoutRef.current) {
        clearTimeout(errorTimeoutRef.current);
        errorTimeoutRef.current = null;
      }
    };
  }, [handleKeyDown, handleKeyUp]);

  // =========================================
  // AUTO SCROLL CURRENT CHARACTER
  // =========================================

  useEffect(() => {
    if (!autoScroll) return;

    currentCharacterRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [index, autoScroll]);

  // =========================================
  // CURRENT METRICS
  // =========================================

  const accuracy =
    stats.total > 0
      ? Math.round(
          (stats.correct / stats.total) * 100
        )
      : 100;

  const elapsedSeconds = getElapsedTime();

  const wpm =
    elapsedSeconds > 0
      ? Math.round(
          stats.correct / 5 / (elapsedSeconds / 60)
        )
      : 0;

  const nextKey = text[index]
    ? findKey(text[index])
    : "";

  // =========================================
  // RENDER
  // =========================================

  return (
    <div className="typing-practice-area">

      {/* =====================================
          LIVE STATISTICS
      ===================================== */}

      {showStats && (
        <div className="typing-live-stats">

          <div className="typing-stat">
            <span>Time</span>
            <strong>{timeLeft}s</strong>
          </div>

          <div className="typing-stat">
            <span>WPM</span>
            <strong>{wpm}</strong>
          </div>

          <div className="typing-stat">
            <span>Accuracy</span>
            <strong>{accuracy}%</strong>
          </div>

          <div className="typing-stat">
            <span>Errors</span>
            <strong>{stats.errors}</strong>
          </div>

        </div>
      )}

      {/* =====================================
          PRACTICE TEXT
      ===================================== */}

      {showText && (
        <div className="typing-text-box">

          {text.split("").map((character, i) => {
            let className = "typing-character";

            if (mistakeIndexes.includes(i)) {
              className += " character-error";
            } else if (i < typedStatus.length) {
              className +=
                typedStatus[i] === "correct"
                  ? " character-correct"
                  : " character-error";
            } else if (i === index && !finished) {
              className += " character-current";
            }

            return (
              <span
                key={i}
                ref={
                  i === index
                    ? currentCharacterRef
                    : null
                }
                className={className}
              >
                {character === " "
                  ? "\u00A0"
                  : character}
              </span>
            );
          })}

        </div>
      )}

      {/* =====================================
          FINISHED MESSAGE
      ===================================== */}

      {finished ? (
        <div className="typing-finished-message">

          <h3>
            {index >= text.length
              ? "Practice completed!"
              : "Time is up!"}
          </h3>

          <p>
            {index >= text.length
              ? "You typed the entire practice text."
              : "Your practice time has ended."}
          </p>

        </div>
      ) : (

        /* =====================================
            VIRTUAL KEYBOARD
        ===================================== */

        showKeyboard && (
          <div className="virtual-keyboard">

            {keyboardRows.map((row, rowIndex) => (

              <div
                className={`keyboard-row row-${rowIndex + 1}`}
                key={rowIndex}
              >

                {row.map((key) => {
                  const isPressed = pressedKey === key.id;

                  const isError = errorKey === key.id;

                  const isNext = nextKey === key.id;

                  return (
                    <div
                      key={key.id}
                      className={[
                        "keyboard-key",
                        `finger-${key.finger}`,
                        key.home ? "home-key" : "",
                        isPressed ? "key-pressed" : "",
                        isError ? "key-incorrect" : "",
                        isNext ? "key-next" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}

                      style={{
                        gridColumn: `span ${key.span || 2}`,

                        ...(showFingerColors
                          ? {
                              "--finger-color":
                                fingerColors[key.finger],
                            }
                          : {}),
                      }}
                    >

                      {Array.isArray(key.label) ? (
                        <span className="key-symbols">
                          <small>{key.label[0]}</small>
                          <strong>{key.label[1]}</strong>
                        </span>
                      ) : (
                        <span>{key.label}</span>
                      )}

                    </div>
                  );
                })}

              </div>
            ))}

          </div>
        )
      )}

    </div>
  );
};

export default VirtualKeyboard;
