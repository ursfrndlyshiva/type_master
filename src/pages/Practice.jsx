
import React, { useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import VirtualKeyboard from "../components/Virtualkeyboard";
import { practiceTexts } from "../data/Lessons";
import { checkLessonPass } from "../utils/typingCalculations";

import {
  saveCompletedLesson,
  saveTypingSession,
  recordTypingKey,
} from "../utils/storage";

import EmptyState from "../components/common/EmptyState";
import { useAppSettings } from "../hooks/useAppSettings";

import "../styles.css";

const Practice = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const lesson = location.state?.lesson;
  const { settings } = useAppSettings();

  // ======================================
  // FIND LESSON PRACTICE TEXT
  // ======================================

  const lessonPractice = practiceTexts.find(
    (item) => item.lessonId === lesson?.id
  );

  const exercises = lessonPractice?.exercises || [];
  const practiceText = exercises[0] || "";

  // ======================================
  // STATES
  // ======================================

  const [restrictErrors, setRestrictErrors] = useState(
    settings.restrictErrors
  );

  // User-defined maximum errors
  const [errorLimit, setErrorLimit] = useState(10);

  const [progress, setProgress] = useState({
    index: 0,
    total: 0,
    errors: 0,
    accuracy: 100,
    grossWpm: 0,
    netWpm: 0,
  });

  const [testResult, setTestResult] = useState(null);
  const [testStatus, setTestStatus] = useState("ready");
  const [attempt, setAttempt] = useState(0);

  // Keep the latest error count without waiting for React state.
  const errorCountRef = useRef(0);

  // Prevent completion from being saved twice.
  const failedRef = useRef(false);

  // ======================================
  // HANDLE PROGRESS
  // ======================================

  const handleProgress = (data) => {
    if (!data || failedRef.current) return;

    const latestErrors = Math.max(
      Number(data.errors) || 0,
      errorCountRef.current
    );

    errorCountRef.current = latestErrors;

    setProgress({
      ...data,
      errors: latestErrors,
    });
  };

  // ======================================
  // HANDLE TEST COMPLETION
  // ======================================

  const handleTestComplete = (results) => {
    if (failedRef.current) return;

    const passResult = checkLessonPass(results, lesson);

    const finalResult = {
      ...results,
      wpm: passResult.actualWpm,
      accuracy: passResult.actualAccuracy,
      passed: passResult.passed,
      status: passResult.status,
      speedPassed: passResult.speedPassed,
      accuracyPassed: passResult.accuracyPassed,
      completionPassed: passResult.completionPassed,
      requiredWpm: passResult.requiredWpm,
      requiredAccuracy: passResult.requiredAccuracy,
      errors: errorCountRef.current,
      errorLimit,
      errorLimitReached: false,
    };

    failedRef.current = true;

    console.log("FINAL LESSON RESULT:", finalResult);

    setTestResult(finalResult);
    setProgress(finalResult);

    saveTypingSession(finalResult, {
      type: "lesson",
      title: lesson?.title || "Typing Lesson",
      lessonId: lesson?.id,
      passed: passResult.passed,
    });

    if (passResult.passed) {
      setTestStatus("passed");
      saveCompletedLesson(lesson.id);
    } else {
      setTestStatus("failed");
    }
  };

  // ======================================
  // HANDLE KEY ERRORS
  // ======================================

  const handleKeyError = (data) => {
    if (failedRef.current) return;

    recordTypingKey(data.expected, false);

    const nextErrors = errorCountRef.current + 1;

    errorCountRef.current = nextErrors;

    setProgress((previous) => ({
      ...previous,
      errors: nextErrors,
    }));

    // FAIL IMMEDIATELY WHEN ERROR LIMIT IS REACHED
    if (nextErrors >= errorLimit) {
      failedRef.current = true;

      const currentAccuracy = Number(progress.accuracy) || 0;
      const currentWpm = Number(progress.netWpm) || 0;

      const failureResult = {
        ...progress,
        wpm: currentWpm,
        accuracy: currentAccuracy,
        errors: nextErrors,

        passed: false,
        status: "failed",

        speedPassed: currentWpm >= (lesson.targetWpm || 0),
        accuracyPassed:
          currentAccuracy >= (lesson.minAccuracy || 95),

        completionPassed: false,

        requiredWpm: lesson.targetWpm || 0,
        requiredAccuracy: lesson.minAccuracy || 95,

        errorLimit,
        errorLimitReached: true,
      };

      setTestResult(failureResult);
      setProgress(failureResult);
      setTestStatus("failed");

      saveTypingSession(failureResult, {
        type: "lesson",
        title: lesson.title || "Typing Lesson",
        lessonId: lesson.id,
        passed: false,
      });
    }
  };

  // ======================================
  // HANDLE CORRECT KEY
  // ======================================

  const handleKeyCorrect = (data) => {
    if (failedRef.current) return;

    recordTypingKey(data.expected, true);
  };

  // ======================================
  // RETRY TEST
  // ======================================

  const handleRetry = () => {
    errorCountRef.current = 0;
    failedRef.current = false;

    setProgress({
      index: 0,
      total: 0,
      errors: 0,
      accuracy: 100,
      grossWpm: 0,
      netWpm: 0,
    });

    setTestResult(null);
    setTestStatus("ready");

    setAttempt((previous) => previous + 1);
  };

  // ======================================
  // REDIRECT IF NO LESSON
  // ======================================

  if (!lesson) {
    return (
      <div className="practice-page">
        <EmptyState
          title="No Lesson Selected"
          description="Please select a lesson before starting practice."
          actionLabel="Browse Lessons"
          onAction={() => navigate("/lessons")}
        />
      </div>
    );
  }

  if (!practiceText) {
    return (
      <div className="practice-page">
        <EmptyState
          title="Practice Unavailable"
          description="No typing exercise was found for this lesson."
          actionLabel="Back to Lessons"
          onAction={() => navigate("/lessons")}
        />
      </div>
    );
  }

  // ======================================
  // RESULTS SCREEN
  // ======================================

  if (testStatus === "passed" || testStatus === "failed") {
    return (
      <div className="practice-page">
        <div className="practice-container">

          <div className="practice-header">
            <button
              className="back-to-lessons"
              onClick={() => navigate("/lessons")}
            >
              ← Back to Lessons
            </button>
          </div>

          <div className="lesson-complete">

            <div className="lesson-complete-icon">
              {testStatus === "passed" ? "🏆" : "💪"}
            </div>

            <span className="section-label">
              {testStatus === "passed"
                ? "LESSON PASSED"
                : "LESSON NOT PASSED"}
            </span>

            <h1>
              {testStatus === "passed"
                ? "Excellent Work! 🎉"
                : testResult?.errorLimitReached
                ? "Error Limit Reached! ❌"
                : "Keep Practicing! 💪"}
            </h1>

            <p>
              {testStatus === "passed"
                ? `Congratulations! You passed ${lesson.title}. The next lesson is now unlocked.`
                : testResult?.errorLimitReached
                ? `You reached your maximum error limit of ${errorLimit}. Your test has been stopped. Try again!`
                : "You did not meet all the requirements. Try again to improve your result."}
            </p>

            {/* RESULTS */}

            <div className="practice-info">

              <div>
                <span>Net WPM</span>
                <strong>
                  {testResult?.wpm?.toFixed(1) || 0}
                </strong>
                <small>
                  Target: {lesson.targetWpm} WPM
                </small>
              </div>

              <div>
                <span>Accuracy</span>
                <strong>
                  {testResult?.accuracy?.toFixed(1) || 0}%
                </strong>
                <small>
                  Required: {lesson.minAccuracy}%
                </small>
              </div>

              <div>
                <span>Errors</span>
                <strong>
                  {testResult?.errors || 0}
                </strong>
                <small>
                  Limit: {testResult?.errorLimit || errorLimit}
                </small>
              </div>

            </div>

            {/* REQUIREMENTS */}

            <div className="practice-instructions">
              <h3>Lesson Requirements</h3>

              <p>
                {testResult?.speedPassed ? "✅" : "❌"}
                {" "}Minimum {testResult?.requiredWpm} WPM
              </p>

              <p>
                {testResult?.accuracyPassed ? "✅" : "❌"}
                {" "}Minimum {testResult?.requiredAccuracy}% Accuracy
              </p>

              <p>
                {testResult?.completionPassed ? "✅" : "❌"}
                {" "}Complete the typing exercise
              </p>

              <p>
                {testResult?.errorLimitReached
                  ? "❌"
                  : "✅"}
                {" "}Stay below the {testResult?.errorLimit || errorLimit} error limit
              </p>

              <p>
                ⏱️ Time Limit: {lesson.duration} seconds
              </p>
            </div>

            {/* REWARD */}

            {testStatus === "passed" && (
              <div className="lesson-complete">
                <h3>🎉 Reward Earned</h3>
                <p>⭐ +{lesson.xp} XP</p>
              </div>
            )}

            {/* ACTIONS */}

            <div className="practice-result-actions">

              {testStatus === "failed" && (
                <button onClick={handleRetry}>
                  🔄 Try Again
                </button>
              )}

              <button onClick={() => navigate("/lessons")}>
                {testStatus === "passed"
                  ? "Continue Learning →"
                  : "Back to Lessons"}
              </button>

            </div>

          </div>
        </div>
      </div>
    );
  }

  // ======================================
  // PRACTICE PAGE
  // ======================================

  return (
    <div className="practice-page">
      <div className="practice-container">

        {/* HEADER */}

        <div className="practice-header">

          <button
            className="back-to-lessons"
            onClick={() => navigate("/lessons")}
          >
            ← Back to Lessons
          </button>

          <span className="section-label">
            {lesson.category || "TYPING LESSON"} · LEVEL {lesson.level}
          </span>

          <h1>{lesson.title}</h1>

          <p>{lesson.description}</p>

        </div>

        {/* LESSON DETAILS */}

        <div className="practice-info">

          <div>
            <span>Difficulty</span>
            <strong>{lesson.category || lesson.difficulty || "Beginner"}</strong>
          </div>

          <div>
            <span>Time Limit</span>
            <strong>{lesson.duration}s</strong>
          </div>

          <div>
            <span>Target Speed</span>
            <strong>{lesson.targetWpm} WPM</strong>
          </div>

          <div>
            <span>Accuracy</span>
            <strong>{lesson.minAccuracy}%</strong>
          </div>

        </div>

        {/* INSTRUCTIONS */}

        <div className="practice-instructions">
          <h3>📖 How to Pass This Lesson</h3>

          <p>
            Type the displayed passage before the timer expires.
            Maintain the required accuracy and net typing speed
            to complete this level.
          </p>

          <p>
            Incorrect characters count as errors. You can continue
            typing after mistakes, but they affect your accuracy.
          </p>

          <p>
            If your errors reach the selected error limit, the test
            will immediately fail and stop.
          </p>
        </div>

        {/* LIVE TYPING TEST */}

        <div className="practice-keyboard-card">

          <div className="practice-card-heading">

            <div>
              <h2>⌨️ Timed Typing Test</h2>
              <p>Focus on accuracy and maintain your rhythm.</p>
            </div>

            <span className="practice-status">
              {progress.index > 0 || progress.errors > 0
                ? "In Progress"
                : "Ready"}
            </span>

          </div>

          {/* ERROR LIMIT SETTING */}

          <div className="error-limit-control">

            <div className="error-limit-heading">
              <div>
                <strong>🚨 Maximum Error Limit</strong>
                <p>
                  The test fails automatically when this number
                  of errors is reached.
                </p>
              </div>

              <div className="error-limit-input">
                <input
                  type="number"
                  min="1"
                  max="999"
                  value={errorLimit}
                  disabled={
                    progress.index > 0 ||
                    progress.errors > 0
                  }
                  onChange={(event) => {
                    const value = Number(event.target.value);

                    if (value >= 1 && value <= 999) {
                      setErrorLimit(value);
                    }
                  }}
                />

                <span>Errors</span>
              </div>
            </div>

            <div className="error-limit-progress">
              <span>
                Errors: {progress.errors} / {errorLimit}
              </span>

              <div className="error-limit-track">
                <div
                  className="error-limit-fill"
                  style={{
                    width: `${Math.min(
                      (progress.errors / errorLimit) * 100,
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>

          </div>

          {/* RESTRICT ERRORS */}

          <div className="restrict-errors-control">

            <div>
              <strong>🛡️ Restrict Errors</strong>

              <p>
                {restrictErrors
                  ? "Incorrect keys are blocked. Correct the character to continue."
                  : "Incorrect characters are accepted and marked red."}
              </p>
            </div>

            <label className="switch">
              <input
                type="checkbox"
                checked={restrictErrors}
                onChange={(event) =>
                  setRestrictErrors(event.target.checked)
                }
              />
              <span className="switch-slider"></span>
            </label>

          </div>

          {/* VIRTUAL KEYBOARD */}

          <VirtualKeyboard
            key={`${lesson.id}-${attempt}`}
            text={practiceText}
            duration={lesson.duration}
            restrictErrors={restrictErrors}
            showFingerColors={settings.showFingerColors}
            showKeyboard={settings.showKeyboard}
            autoScroll={settings.autoScroll}
            showText={true}
            showStats={settings.showStats}
            onProgress={handleProgress}
            onKeyError={handleKeyError}
            onKeyCorrect={handleKeyCorrect}
            onComplete={handleTestComplete}
          />

        </div>
      </div>
    </div>
  );
};

export default Practice;
