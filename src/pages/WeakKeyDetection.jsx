
import React, { useEffect, useRef, useState } from "react";

import VirtualKeyboard from "../components/Virtualkeyboard";

import {
  generateParagraph,
  generateWordsForLetters,
  alphabet,
} from "../utils/wordGenerator";

import {
  STORAGE_KEYS,
  readJSON,
  writeJSON,
  removeStoredValue,
} from "../utils/storage";

import {
  createEmptyKeyStats,
  recordKeyAttempt,
  getKeyAccuracy,
  findWeakKeys,
} from "../utils/typingCalculations";

import { useAppSettings } from "../hooks/useAppSettings";

import "../styles.css";

// =====================================
// INITIAL STATISTICS
// =====================================

const getSavedStats = () => ({
  ...createEmptyKeyStats(),
  ...readJSON(STORAGE_KEYS.weakKeys, {}),
});

const WeakKeyDetection = () => {
  const { settings } = useAppSettings();

  // =====================================
  // PAGE STATES
  // =====================================

  const [phase, setPhase] = useState("assessment");

  const [paragraph, setParagraph] = useState(
    () => generateParagraph(100)
  );

  const [assessmentStats, setAssessmentStats] = useState(
    createEmptyKeyStats()
  );

  const assessmentStatsRef = useRef(createEmptyKeyStats());

  const [savedStats, setSavedStats] = useState(getSavedStats);

  const [weakLetters, setWeakLetters] = useState([]);

  // =====================================
  // PRACTICE STATES
  // =====================================

  const [practiceMode, setPracticeMode] = useState("");

  const [practiceText, setPracticeText] = useState("");

  const [practiceTitle, setPracticeTitle] = useState("");

  const [selectedLetter, setSelectedLetter] = useState("");

  const [weakPracticeIndex, setWeakPracticeIndex] = useState(0);

  const [sessionId, setSessionId] = useState(0);

  const [practiceResults, setPracticeResults] = useState([]);

  const [lastPracticeResult, setLastPracticeResult] = useState(null);

  // =====================================
  // SAVE STATISTICS
  // =====================================

  useEffect(() => {
    writeJSON(STORAGE_KEYS.weakKeys, savedStats);
  }, [savedStats]);

  // =====================================
  // RECORD KEY ATTEMPTS
  // =====================================

  const recordKey = (letter, isCorrect) => {
    const updated = recordKeyAttempt(
      assessmentStatsRef.current,
      letter,
      isCorrect
    );

    assessmentStatsRef.current = updated;

    setAssessmentStats(updated);
  };

  const handleCorrectKey = ({ expected }) => {
    recordKey(expected, true);
  };

  const handleIncorrectKey = ({ expected }) => {
    recordKey(expected, false);
  };

  // =====================================
  // LETTER ACCURACY
  // =====================================

  const getAccuracy = (letter, stats = assessmentStats) => {
    return getKeyAccuracy(letter, stats);
  };

  // =====================================
  // COMPLETE ASSESSMENT
  // =====================================

  const handleAssessmentComplete = () => {
    const results = assessmentStatsRef.current;

    setAssessmentStats(results);
    setSavedStats(results);

    const weak = findWeakKeys(results);

    setWeakLetters(weak);

    setPhase("results");
  };

  // =====================================
  // GENERATE WORDS FOR LETTER
  // =====================================

  const createLetterPractice = (letter, count = 25) => {
    if (!letter) return "";

    const words = generateWordsForLetters(
      [letter],
      count
    );

    return words.join(" ");
  };

  // =====================================
  // START WEAK-KEY PRACTICE
  // =====================================

  const startWeakPractice = () => {
    if (weakLetters.length === 0) return;

    const firstLetter = weakLetters[0].letter;

    const words = createLetterPractice(firstLetter);

    if (!words) return;

    setPracticeMode("weak");

    setWeakPracticeIndex(0);

    setPracticeResults([]);

    setLastPracticeResult(null);

    setSelectedLetter(firstLetter);

    setPracticeText(words);

    setPracticeTitle(
      `Practice Letter ${firstLetter.toUpperCase()}`
    );

    setSessionId((previous) => previous + 1);

    setPhase("practice");
  };

  // =====================================
  // MOVE TO NEXT WEAK LETTER
  // =====================================

  const nextWeakLetter = () => {
    const nextIndex = weakPracticeIndex + 1;

    if (nextIndex >= weakLetters.length) {
      setPhase("practiceComplete");
      return;
    }

    const nextLetter = weakLetters[nextIndex].letter;

    const words = createLetterPractice(nextLetter);

    if (!words) {
      setPhase("practiceComplete");
      return;
    }

    setWeakPracticeIndex(nextIndex);

    setSelectedLetter(nextLetter);

    setPracticeText(words);

    setPracticeTitle(
      `Practice Letter ${nextLetter.toUpperCase()}`
    );

    setLastPracticeResult(null);

    setSessionId((previous) => previous + 1);
  };

  // =====================================
  // HANDLE PRACTICE COMPLETION
  // =====================================

  const handlePracticeComplete = (result) => {
    if (!result.completed) {
      setLastPracticeResult(result);
      return;
    }

    const practiceResult = {
      letter: selectedLetter,
      wpm: result.wpm,
      accuracy: result.accuracy,
      errors: result.errors,
    };

    setPracticeResults((previous) => [
      ...previous,
      practiceResult,
    ]);

    setLastPracticeResult(result);

    if (practiceMode === "weak") {
      nextWeakLetter();
    }
  };

  // =====================================
  // START INDIVIDUAL A-Z PRACTICE
  // =====================================

  const startLetterPractice = (letter) => {
    const words = createLetterPractice(letter, 30);

    if (!words) return;

    setPracticeMode("single");

    setSelectedLetter(letter);

    setPracticeText(words);

    setPracticeTitle(
      `Words Containing ${letter.toUpperCase()}`
    );

    setLastPracticeResult(null);

    setSessionId((previous) => previous + 1);

    setPhase("practice");
  };

  // =====================================
  // GENERATE ANOTHER WORD SET
  // =====================================

  const generateAnotherSet = () => {
    if (!selectedLetter) return;

    const count = practiceMode === "weak" ? 25 : 30;

    const words = createLetterPractice(
      selectedLetter,
      count
    );

    if (!words) return;

    setPracticeText(words);

    setLastPracticeResult(null);

    setSessionId((previous) => previous + 1);
  };

  // =====================================
  // RESTART ASSESSMENT
  // =====================================

  const restartAssessment = () => {
    const empty = createEmptyKeyStats();

    assessmentStatsRef.current = empty;

    setAssessmentStats(empty);

    setParagraph(generateParagraph(100));

    setWeakLetters([]);

    setPracticeResults([]);

    setLastPracticeResult(null);

    setPhase("assessment");
  };

  // =====================================
  // RESET SAVED STATISTICS
  // =====================================

  const resetSavedStats = () => {
    const empty = createEmptyKeyStats();

    assessmentStatsRef.current = empty;

    setAssessmentStats(empty);

    setSavedStats(empty);

    setWeakLetters([]);

    setPracticeResults([]);

    removeStoredValue(STORAGE_KEYS.weakKeys);
  };

  // =====================================
  // RETURN TO RESULTS
  // =====================================

  const backToResults = () => {
    setPhase("results");
  };

  // =====================================
  // RENDER
  // =====================================

  return (
    <div className="weak-page">

      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <div className="weak-header">
        <div>
          <span className="weak-label">
            🎯 PERSONALIZED TYPING TRAINING
          </span>

          <h1>Weak Key Detection</h1>

          <p>
            Discover your problem keys and improve
            your typing accuracy with targeted practice.
          </p>
        </div>
      </div>

      {/* =====================================
          PAGE STEPS
      ===================================== */}

      <div className="weak-steps">

        <div
          className={
            phase === "assessment"
              ? "weak-step active"
              : "weak-step"
          }
        >
          <span>1</span>
          Assessment
        </div>

        <div
          className={
            phase === "results"
              ? "weak-step active"
              : "weak-step"
          }
        >
          <span>2</span>
          Analysis
        </div>

        <div
          className={
            phase === "practice" ||
            phase === "practiceComplete"
              ? "weak-step active"
              : "weak-step"
          }
        >
          <span>3</span>
          Practice
        </div>

      </div>

      {/* =====================================
          ASSESSMENT PAGE
      ===================================== */}

      {phase === "assessment" && (

        <section className="weak-card">

          <div className="weak-card-heading">
            <div>
              <h2>⌨️ Typing Assessment</h2>

              <p>
                Type the paragraph naturally. Your mistakes
                will be recorded for each letter.
              </p>
            </div>

            <span className="weak-duration">
              ⏱️ 2 Minutes
            </span>
          </div>

          <div className="assessment-info">

            <div>
              <strong>100</strong>
              <span>Words Approximately</span>
            </div>

            <div>
              <strong>A–Z</strong>
              <span>Letter Analysis</span>
            </div>

            <div>
              <strong>Live</strong>
              <span>Error Tracking</span>
            </div>

          </div>

          <VirtualKeyboard
            key={`assessment-${paragraph}`}
            text={paragraph}
            duration={120}
            restrictErrors={settings.restrictErrors}
            showFingerColors={settings.showFingerColors}
            showText={true}
            showStats={settings.showStats}
            showKeyboard={settings.showKeyboard}
            autoScroll={settings.autoScroll}
            minWpm={0}
            minAccuracy={0}
            onKeyCorrect={handleCorrectKey}
            onKeyError={handleIncorrectKey}
            onComplete={handleAssessmentComplete}
          />

        </section>
      )}

      {/* =====================================
          RESULTS PAGE
      ===================================== */}

      {phase === "results" && (

        <>
          <section className="weak-card">

            <div className="weak-card-heading">

              <div>
                <h2>📊 Your Typing Analysis</h2>

                <p>
                  These results are based on your
                  paragraph assessment.
                </p>
              </div>

              <button
                type="button"
                className="weak-secondary-button"
                onClick={restartAssessment}
              >
                🔄 Retake Test
              </button>

            </div>

            {/* WEAK LETTERS */}

            <div className="weak-result-box">

              <h3>⚠️ Keys That Need Improvement</h3>

              {weakLetters.length > 0 ? (

                <div className="weak-letter-list">

                  {weakLetters.map((item) => (

                    <div
                      className="weak-letter-item"
                      key={item.letter}
                    >
                      <strong>
                        {item.letter.toUpperCase()}
                      </strong>

                      <span>
                        {item.accuracy}% Accuracy
                      </span>

                      <small>
                        {item.errors} Errors
                      </small>
                    </div>

                  ))}

                </div>

              ) : (

                <p>
                  🎉 No weak keys were detected, or there
                  were not enough letter attempts recorded.
                  Try a longer assessment if necessary.
                </p>

              )}

            </div>

            <button
              type="button"
              className="weak-primary-button"
              onClick={startWeakPractice}
              disabled={weakLetters.length === 0}
            >
              🎯 Practice My Weak Keys
            </button>

          </section>

          {/* ALL LETTER STATISTICS */}

          <section className="weak-card">

            <div className="weak-card-heading">
              <div>
                <h2>📈 All Letter Statistics</h2>

                <p>
                  Accuracy for each letter recorded
                  during your assessment.
                </p>
              </div>
            </div>

            <div className="alphabet-stats">

              {alphabet.map((letter) => {
                const item = assessmentStats[letter];

                const accuracy = getAccuracy(
                  letter,
                  assessmentStats
                );

                return (
                  <div
                    className="alphabet-stat"
                    key={letter}
                  >
                    <strong>
                      {letter.toUpperCase()}
                    </strong>

                    <span>
                      {accuracy === null
                        ? "—"
                        : `${accuracy}%`}
                    </span>

                    <small>
                      {item?.errors || 0} Errors
                    </small>
                  </div>
                );
              })}

            </div>

          </section>
        </>
      )}

      {/* =====================================
          PRACTICE PAGE
      ===================================== */}

      {phase === "practice" && (

        <section className="weak-card">

          <div className="weak-card-heading">

            <div>
              <h2>⌨️ {practiceTitle}</h2>

              <p>
                Practice words containing this letter.
              </p>
            </div>

            <button
              type="button"
              className="weak-secondary-button"
              onClick={backToResults}
            >
              ← Back to Analysis
            </button>

          </div>

          {/* SEQUENTIAL WEAK LETTER PROGRESS */}

          {practiceMode === "weak" && (

            <>
              <div className="weak-practice-progress">

                {weakLetters.map((item, i) => (

                  <div
                    key={item.letter}
                    className={[
                      "weak-practice-letter",
                      i === weakPracticeIndex ? "active" : "",
                      i < weakPracticeIndex ? "completed" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {item.letter.toUpperCase()}
                  </div>

                ))}

              </div>

              <p className="weak-practice-count">
                Letter {weakPracticeIndex + 1} of{" "}
                {weakLetters.length}
              </p>
            </>

          )}

          {/* CURRENT LETTER */}

          <div className="weak-current-letter">
            {selectedLetter.toUpperCase()}
          </div>

          {/* VIRTUAL KEYBOARD */}

          <VirtualKeyboard
            key={`practice-${sessionId}`}
            text={practiceText}
            duration={300}
            restrictErrors={settings.restrictErrors}
            showFingerColors={settings.showFingerColors}
            showText={true}
            showStats={settings.showStats}
            showKeyboard={settings.showKeyboard}
            autoScroll={settings.autoScroll}
            minWpm={0}
            minAccuracy={0}
            onComplete={handlePracticeComplete}
          />

          {/* LATEST PRACTICE RESULT */}

          {lastPracticeResult && (

            <div className="weak-result-box">

              <h3>📊 Practice Result</h3>

              <div className="assessment-info">

                <div>
                  <strong>
                    {lastPracticeResult.wpm || 0}
                  </strong>
                  <span>WPM</span>
                </div>

                <div>
                  <strong>
                    {lastPracticeResult.accuracy || 0}%
                  </strong>
                  <span>Accuracy</span>
                </div>

                <div>
                  <strong>
                    {lastPracticeResult.errors || 0}
                  </strong>
                  <span>Errors</span>
                </div>

              </div>

            </div>

          )}

          {/* PRACTICE CONTROLS */}

          <div className="weak-practice-controls">

            <button
              type="button"
              className="weak-secondary-button"
              onClick={generateAnotherSet}
            >
              🔄 Generate New Words
            </button>

            {practiceMode === "weak" && (

              <button
                type="button"
                className="weak-primary-button"
                onClick={nextWeakLetter}
              >
                {weakPracticeIndex === weakLetters.length - 1
                  ? "Finish Practice →"
                  : "Next Letter →"}
              </button>

            )}

          </div>

        </section>
      )}

      {/* =====================================
          PRACTICE COMPLETE
      ===================================== */}

      {phase === "practiceComplete" && (

        <section className="weak-card practice-complete">

          <div className="practice-complete-icon">
            🎉
          </div>

          <h2>Weak Key Practice Completed!</h2>

          <p>
            You have completed practice for all your
            detected weak letters.
          </p>

          <div className="weak-completed-list">

            {weakLetters.map((item) => (

              <div
                className="weak-completed-item"
                key={item.letter}
              >
                <strong>
                  {item.letter.toUpperCase()}
                </strong>

                <span>✅ Completed</span>
              </div>

            ))}

          </div>

          {/* PRACTICE PERFORMANCE */}

          <div className="weak-result-box">

            <h3>📊 Your Practice Performance</h3>

            {practiceResults.length > 0 ? (

              <div className="alphabet-stats">

                {practiceResults.map((result, index) => (

                  <div
                    className="alphabet-stat"
                    key={`${result.letter}-${index}`}
                  >
                    <strong>
                      {result.letter.toUpperCase()}
                    </strong>

                    <span>
                      {result.accuracy}%
                    </span>

                    <small>
                      {result.wpm} WPM
                    </small>
                  </div>

                ))}

              </div>

            ) : (

              <p>No completed practice sessions recorded.</p>

            )}

          </div>

          <button
            type="button"
            className="weak-primary-button"
            onClick={backToResults}
          >
            ← Back to Analysis
          </button>

        </section>
      )}

      {/* =====================================
          ALL KEYS A-Z PRACTICE
      ===================================== */}

      <section className="weak-card all-keys-section">

        <div className="weak-card-heading">
          <div>
            <h2>⌨️ Practice All Keys A–Z</h2>

            <p>
              Select any letter to generate words
              containing that letter.
            </p>
          </div>
        </div>

        <div className="all-keys-grid">

          {alphabet.map((letter) => {
            const accuracy = getAccuracy(letter);

            const isWeak = weakLetters.some(
              (item) => item.letter === letter
            );

            return (
              <button
                type="button"
                key={letter}
                className={[
                  "all-key-button",
                  isWeak ? "weak-key-button" : "",
                  selectedLetter === letter &&
                  phase === "practice"
                    ? "selected-key-button"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}

                onClick={() => startLetterPractice(letter)}
              >
                <strong>
                  {letter.toUpperCase()}
                </strong>

                <small>
                  {accuracy === null
                    ? "Practice"
                    : `${accuracy}%`}
                </small>
              </button>
            );
          })}

        </div>

      </section>

      {/* =====================================
          SAVED PROGRESS
      ===================================== */}

      <section className="weak-card saved-weak-section">

        <div>
          <h2>💾 Saved Weak Key Progress</h2>

          <p>
            Your latest paragraph assessment is saved
            in this browser.
          </p>
        </div>

        <button
          type="button"
          className="weak-secondary-button"
          onClick={resetSavedStats}
        >
          🗑️ Reset Statistics
        </button>

      </section>

    </div>
  );
};

export default WeakKeyDetection;
