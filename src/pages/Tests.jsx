import React, { useState } from "react";
import { loremIpsum } from "lorem-ipsum";

import VirtualKeyboard from "../components/Virtualkeyboard";
import "../styles.css";

import { testCategories, testDurations } from "../data/TestData";
import { useAppSettings } from "../hooks/useAppSettings";
import {
  saveTypingSession,
  recordTypingKey,
} from "../utils/storage";

const Tests = () => {
  const { settings } = useAppSettings();

  // ======================================
  // STATES
  // ======================================

  const [difficulty, setDifficulty] = useState("beginner");

  const [duration, setDuration] = useState(
    settings.testDuration / 60
  );

  const [test, setTest] = useState(null);
  const [started, setStarted] = useState(false);
  const [result, setResult] = useState(null);

  const [restrictErrors, setRestrictErrors] = useState(
    settings.restrictErrors
  );

  // ======================================
  // SELECTED CATEGORY
  // ======================================

  const selectedCategory = testCategories.find(
    (category) => category.id === difficulty
  );

  // ======================================
  // GENERATE RANDOM TEST
  // ======================================

  const generateTest = () => {
    if (!selectedCategory) return;

    const targetWpm = selectedCategory.targetWpm;

    // Generate approximately enough words for the selected duration
    const wordCount = Math.max(
      1,
      Math.ceil(targetWpm * duration)
    );

    const passage = loremIpsum({
      count: wordCount,
      units: "words",
      format: "plain",
    });

    setTest({
      id: Date.now(),
      title: `${selectedCategory.name} Typing Test`,
      difficulty: selectedCategory.name,
      duration,
      targetWpm,
      minAccuracy: selectedCategory.minAccuracy ?? 95,
      text: passage,
    });

    setStarted(false);
    setResult(null);
  };

  // ======================================
  // START TEST
  // ======================================

  const startTest = () => {
    if (!test) return;

    setResult(null);
    setStarted(true);
  };

  // ======================================
  // HANDLE TEST COMPLETION
  // ======================================

  const handleTestComplete = (data) => {
    const completed = data.completed === true;

    const speedPassed = data.wpm >= test.targetWpm;

    const accuracyPassed =
      data.accuracy >= test.minAccuracy;

    const passed =
      completed &&
      speedPassed &&
      accuracyPassed;

    const finalResult = {
      ...data,
      passed,
      completed,
      speedPassed,
      accuracyPassed,
    };

    setResult(finalResult);

    saveTypingSession(finalResult, {
      type: "test",
      title: test.title,
      passed,
    });
  };

  // ======================================
  // KEYBOARD TRACKING
  // ======================================

  const handleKeyCorrect = ({ expected }) => {
    recordTypingKey(expected, true);
  };

  const handleKeyError = ({ expected }) => {
    recordTypingKey(expected, false);
  };

  // ======================================
  // RESET TEST
  // ======================================

  const resetTest = () => {
    setStarted(false);
    setResult(null);
    setTest(null);
  };

  // ======================================
  // PAGE
  // ======================================

  return (
    <div className="tests-page">

      {/* PAGE HEADER */}

      <div className="tests-header">
        <h1>Typing Tests ⌨️</h1>

        <p>
          Challenge yourself and improve your typing speed.
        </p>
      </div>

      {/* ======================================
          TEST SETTINGS
      ====================================== */}

      {!started && !result && (
        <div className="test-settings">

          <div className="test-setting">
            <label>Difficulty</label>

            <select
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value);
                setTest(null);
              }}
            >
              {testCategories.map((category) => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="test-setting">
            <label>Duration</label>

            <select
              value={duration}
              onChange={(e) => {
                setDuration(Number(e.target.value));
                setTest(null);
              }}
            >
              {testDurations.map((time) => (
                <option key={time} value={time}>
                  {time} Minute{time > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={generateTest}
            className="generate-test-btn"
          >
            🎲 Generate Random Test
          </button>

        </div>
      )}

      {/* ======================================
          GENERATED TEST PREVIEW
      ====================================== */}

      {test && !started && !result && (
        <div className="generated-test">

          <div className="generated-test-header">

            <div>
              <span className="test-difficulty">
                {test.difficulty}
              </span>

              <h2>{test.title}</h2>
            </div>

            <span className="test-duration">
              ⏱️ {test.duration} min
            </span>

          </div>

          {/* REQUIREMENTS */}

          <div className="test-requirements">

            <div>
              <strong>{test.targetWpm}</strong>
              <span>Target WPM</span>
            </div>

            <div>
              <strong>{test.minAccuracy}%</strong>
              <span>Required Accuracy</span>
            </div>

          </div>

          {/* PASSAGE */}

          <div className="test-passage">
            <p>{test.text}</p>
          </div>

          {/* ACTIONS */}

          <button
            onClick={startTest}
            className="start-test-btn"
          >
            🚀 Start Test
          </button>

          <button
            onClick={generateTest}
            className="generate-test-btn"
          >
            🔄 Generate Another Passage
          </button>

        </div>
      )}

      {/* ======================================
          ACTIVE TYPING TEST
      ====================================== */}

      {started && test && (
        <div className="active-test">

          <div className="active-test-header">

            <div>
              <h2>{test.title}</h2>

              <p>
                🎯 Target: {test.targetWpm} WPM
                {" | "}
                Accuracy: {test.minAccuracy}%
              </p>
            </div>

            <button onClick={resetTest}>
              ✖ Exit Test
            </button>

          </div>

          {/* RESTRICT ERRORS */}

          <label className="restrict-errors-option">

            <input
              type="checkbox"
              checked={restrictErrors}
              onChange={(e) =>
                setRestrictErrors(e.target.checked)
              }
            />

            🛡️ Restrict typing when an incorrect key is pressed

          </label>

          {/* VIRTUAL KEYBOARD */}

          <VirtualKeyboard
            key={test.id}
            text={test.text}
            duration={test.duration * 60}
            restrictErrors={restrictErrors}
            showFingerColors={settings.showFingerColors}
            showKeyboard={settings.showKeyboard}
            autoScroll={settings.autoScroll}
            showText={true}
            showStats={settings.showStats}
            onComplete={handleTestComplete}
            onKeyCorrect={handleKeyCorrect}
            onKeyError={handleKeyError}
          />

        </div>
      )}

      {/* ======================================
          TEST RESULTS
      ====================================== */}

      {result && (
        <div className="test-result">

          <div className="test-result-icon">
            {result.passed ? "🏆" : "💪"}
          </div>

          <h2>
            {result.passed
              ? "Test Passed! 🎉"
              : "Test Not Passed"}
          </h2>

          <p>
            {result.passed
              ? "Great work! You achieved all the required targets."
              : "You did not meet all the required targets. Keep practicing and try again!"}
          </p>

          {/* PERFORMANCE */}

          <div className="test-requirements">

            <div>
              <strong>
                {Number(result.wpm || 0).toFixed(1)}
              </strong>
              <span>Your WPM</span>
            </div>

            <div>
              <strong>
                {Number(result.accuracy || 0).toFixed(1)}%
              </strong>
              <span>Your Accuracy</span>
            </div>

            <div>
              <strong>{result.errors || 0}</strong>
              <span>Errors</span>
            </div>

          </div>

          {/* REQUIREMENT CHECKS */}

          <div className="test-result-checks">

            <p>
              {result.completed ? "✅" : "❌"}
              {" "}Completed entire passage
            </p>

            <p>
              {result.speedPassed ? "✅" : "❌"}
              {" "}Required speed: {test.targetWpm} WPM
            </p>

            <p>
              {result.accuracyPassed ? "✅" : "❌"}
              {" "}Required accuracy: {test.minAccuracy}%
            </p>

          </div>

          {/* ACTIONS */}

          <button
            onClick={startTest}
            className="start-test-btn"
          >
            🔄 Try Again
          </button>

          <button
            onClick={resetTest}
            className="generate-test-btn"
          >
            ⚙️ Back to Test Settings
          </button>

        </div>
      )}

      {/* ======================================
          EMPTY STATE
      ====================================== */}

      {!test && !started && (
        <div className="test-empty">

          <div className="test-empty-icon">
            ⌨️
          </div>

          <h2>Ready for a Challenge? 🚀</h2>

          <p>
            Select your difficulty and duration,
            then generate a random typing test.
          </p>

        </div>
      )}

    </div>
  );
};

export default Tests;