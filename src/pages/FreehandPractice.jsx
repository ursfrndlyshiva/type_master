import React, { useState, useRef, useEffect } from "react";

import VirtualKeyboard from "../components/Virtualkeyboard";
import { useAppSettings } from "../hooks/useAppSettings";

import "../styles.css";
import Fab from "@mui/material/Fab";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// ==========================================
// PRACTICE CONTENT
// ==========================================

const rowKeys = {
  "Home Row": "asdfghjkl;",
  "Top Row": "qwertyuiop",
  "Bottom Row": "zxcvbnm,.",
  "All Rows": "abcdefghijklmnopqrstuvwxyz",
};

const wordBank = {
  "Home Row": [
    "sad", "dad", "ask", "had", "fall", "glass",
    "flag", "hall", "dash", "shall", "flash",
    "glad", "lass", "salad", "flask",
  ],

  "Top Row": [
    "type", "write", "power", "quiet", "query",
    "wire", "tree", "poet", "pure", "your",
    "try", "tower", "quite", "route",
  ],

  "Bottom Row": [
    "man", "can", "van", "box", "mix",
    "cab", "maximum", "zoom", "name", "move",
    "zone", "cave", "brave",
  ],

  "All Rows": [
    "practice", "keyboard", "computer", "typing",
    "learning", "accuracy", "speed", "focus",
    "development", "programming", "improve",
    "consistency", "creative", "challenge",
  ],
};

const sentenceBank = {
  "Home Row": [
    "A sad lad had a glass.",
    "Dad has a salad and a flag.",
    "A glad dad asks a lad.",
    "All hands stay on the home row.",
  ],

  "Top Row": [
    "We write our own story.",
    "You type quite well.",
    "Try to write your own query.",
    "Your power to type will grow.",
  ],

  "Bottom Row": [
    "A man can move a box.",
    "Move the van near the cave.",
    "A brave man can become amazing.",
    "Maximum focus can improve your typing.",
  ],

  "All Rows": [
    "Practice every day to improve your typing speed.",
    "Accuracy is more important than typing quickly.",
    "Keep your fingers relaxed and maintain a steady rhythm.",
    "Learning a new skill requires patience and consistency.",
  ],
};

// ==========================================
// TEXT GENERATOR
// ==========================================

const shuffleArray = (array) => {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
};

const generateWords = (row, count = 60) => {
  const bank = wordBank[row];
  const words = [];

  while (words.length < count) {
    words.push(...shuffleArray(bank));
  }

  return words.slice(0, count).join(" ");
};

const generateSentences = (row, count = 15) => {
  const bank = sentenceBank[row];
  const sentences = [];

  while (sentences.length < count) {
    sentences.push(...shuffleArray(bank));
  }

  return sentences.slice(0, count).join(" ");
};

const generateKeys = (row, count = 300) => {
  const keys = rowKeys[row];
  let text = "";

  for (let i = 0; i < count; i++) {
    text += keys[Math.floor(Math.random() * keys.length)];

    if ((i + 1) % 6 === 0) {
      text += " ";
    }
  }

  return text.trim();
};

const generateParagraphs = (row) => {
  return generateSentences(row, 35);
};

const generatePracticeText = (row, type) => {
  switch (type) {
    case "Keys":
      return generateKeys(row);

    case "Words":
      return generateWords(row);

    case "Sentences":
      return generateSentences(row);

    case "Paragraphs":
      return generateParagraphs(row);

    default:
      return generateWords(row);
  }
};

// ==========================================
// DEFAULT STATS
// ==========================================

const initialStats = {
  index: 0,
  total: 0,
  errors: 0,
  accuracy: 100,
  grossWpm: 0,
  netWpm: 0,
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const FreehandPractice = () => {
  const { settings } = useAppSettings();

  const [selectedRow, setSelectedRow] = useState("All Rows");
  const [selectedType, setSelectedType] = useState("");
  const [selectedTime, setSelectedTime] = useState(1);

  const [practiceText, setPracticeText] = useState("");
  const [practiceKey, setPracticeKey] = useState(0);

  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const [progress, setProgress] = useState(initialStats);
  const [result, setResult] = useState(null);

  const [restrictErrors, setRestrictErrors] = useState(
    settings.restrictErrors
  );

  const finishedRef = useRef(false);

  // ========================================
  // GENERATE NEW TEXT
  // ========================================

  const generateText = () => {
    return generatePracticeText(
      selectedRow,
      selectedType
    );
  };

  // ========================================
  // START PRACTICE
  // ========================================

  const startPractice = () => {
    finishedRef.current = false;

    setPracticeText(generateText());
    setProgress(initialStats);
    setResult(null);
    setFinished(false);
    setStarted(true);

    setPracticeKey((previous) => previous + 1);
  };

  // ========================================
  // HANDLE PROGRESS
  // ========================================

  const handleProgress = (data) => {
    if (finishedRef.current) return;

    setProgress((previous) => ({
      ...previous,
      ...data,
    }));
  };

  // ========================================
  // COMPLETE PRACTICE
  // ========================================

  const handleComplete = (data = {}) => {
    if (finishedRef.current) return;

    finishedRef.current = true;

    const finalResult = {
      ...progress,
      ...data,
    };

    setResult(finalResult);
    setProgress(finalResult);
    setFinished(true);
    setStarted(false);
  };

  // ========================================
  // RETRY
  // ========================================

  const retryPractice = () => {
    startPractice();
  };

  // ========================================
  // CHANGE SETTINGS
  // ========================================

  const changeSettings = () => {
    finishedRef.current = true;

    setStarted(false);
    setFinished(false);
    setResult(null);
    setPracticeText("");
    setProgress(initialStats);
  };

  // ========================================
  // RESULT SCREEN
  // ========================================

  if (finished) {
    return (
      <div className="freehand-page">
        <div className="freehand-container">

          <div className="freehand-result">

            <div className="freehand-result-icon">
              🏆
            </div>

            <span className="section-label">
              FREEHAND PRACTICE COMPLETED
            </span>

            <h1>Practice Complete!</h1>

            <p>
              Great work! Here are your typing results.
            </p>

            <div className="freehand-stats-grid">

              <div>
                <span>Net WPM</span>
                <strong>
                  {Number(
                    result?.netWpm ?? result?.wpm ?? 0
                  ).toFixed(1)}
                </strong>
              </div>

              <div>
                <span>Accuracy</span>
                <strong>
                  {Number(result?.accuracy ?? 0).toFixed(1)}%
                </strong>
              </div>

              <div>
                <span>Errors</span>
                <strong>{result?.errors || 0}</strong>
              </div>

            </div>

            <div className="freehand-result-actions">

              <button
                className="freehand-primary-btn"
                onClick={retryPractice}
              >
                🔄 Practice Again
              </button>

              <button
                className="freehand-secondary-btn"
                onClick={changeSettings}
              >
                Change Settings
              </button>

            </div>

          </div>

        </div>
      </div>
    );
  }

  // ========================================
  // MAIN PAGE
  // ========================================

  return (
    <div className="freehand-page">

      <div className="freehand-container">

        {/* HEADER */}

        <header className="freehand-header">

          <span className="section-label">
            OPEN TYPING PRACTICE
          </span>

          <h1>Freehand Typing</h1>

          <p>
            Practice freely without lessons or fixed exercises.
            Choose your preferred keyboard area and typing style.
          </p>

        </header>

        {/* SETTINGS */}

        {!started && (

          <div className="freehand-settings">

            {/* ROW */}

            <section className="freehand-setting-section">

              <h2>Choose Keyboard Row</h2>

              <p>Select the keys you want to practice.</p>

              <div className="freehand-option-grid">

                {Object.keys(rowKeys).map((row) => (
                  <button
                    key={row}
                    className={`freehand-option ${
                      selectedRow === row ? "active" : ""
                    }`}
                    onClick={() => setSelectedRow(row)}
                  >

                    <strong>{row}</strong>

                    <small>
                      {rowKeys[row].toUpperCase()}
                    </small>

                  </button>
                ))}

              </div>

            </section>

            {/* TYPE */}

            <section className="freehand-setting-section">

              <h2>Practice Content</h2>

              <p>Choose what you want to type.</p>

              <div className="freehand-option-grid">

                {["Keys", "Words", "Sentences", "Paragraphs"].map(
                  (type) => (
                    <button
                      key={type}
                      className={`freehand-option ${
                        selectedType === type ? "active" : ""
                      }`}
                      onClick={() => setSelectedType(type)}
                    >
                      <strong>
                        {type === "Keys"
                          ? "🔤 Keys"
                          : type === "Words"
                          ? "📝 Words"
                          : type === "Sentences"
                          ? "📄 Sentences"
                          : "📚 Paragraphs"}
                      </strong>
                    </button>
                  )
                )}

              </div>

            </section>

            {/* TIME */}

            <section className="freehand-setting-section">

              <h2>Practice Duration</h2>

              <p>How long do you want to practice?</p>

              <div className="freehand-time-options">

                {[1, 3, 5, 10].map((time) => (
                  <button
                    key={time}
                    className={`freehand-time ${
                      selectedTime === time ? "active" : ""
                    }`}
                    onClick={() => setSelectedTime(time)}
                  >
                    <strong>{time}</strong>
                    <span>Min</span>
                  </button>
                ))}

              </div>

            </section>

            {/* START */}

            <div className="freehand-start-card">

              <div>
                <span className="section-label">
                  READY TO PRACTICE?
                </span>

                <h3>
                  {selectedRow} · {selectedType}
                </h3>

                <p>
                  {selectedTime} minute
                  {selectedTime > 1 ? "s" : ""} typing session
                </p>
              </div>

              <button
                className="freehand-primary-btn"
                onClick={startPractice}
              >
                Start Typing →
              </button>

            </div>

          </div>
        )}

        {/* ACTIVE PRACTICE */}

        {started && (

          <div className="freehand-active">

            <div className="freehand-active-header">

              <div>
                <span className="section-label">
                  FREEHAND SESSION
                </span>

                <h2>
                  {selectedRow} · {selectedType}
                </h2>
              </div>

              <Fab
      color="primary"
      aria-label="go back"
      onClick={changeSettings}
      sx={{
        position: "fixed",
        top: 90,
        left: 22,
        zIndex: 9999,
        boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
      }}
    >
      <ArrowBackIcon />
    </Fab>

            </div>

            {/* STATS */}

            <div className="freehand-stats-grid">

              <div>
                <span>Net WPM</span>
                <strong>
                  {Number(progress.netWpm || 0).toFixed(0)}
                </strong>
              </div>

              <div>
                <span>Accuracy</span>
                <strong>
                  {Number(progress.accuracy ?? 100).toFixed(1)}%
                </strong>
              </div>

              <div>
                <span>Errors</span>
                <strong>{progress.errors || 0}</strong>
              </div>

            </div>

            {/* ERROR RESTRICTION */}

            <div className="freehand-restrict">

              <div>
                <strong>🛡️ Restrict Errors</strong>

                <p>
                  {restrictErrors
                    ? "Wrong keys are blocked until corrected."
                    : "Wrong characters are accepted and counted."}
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

            {/* KEYBOARD */}

            <div className="practice-keyboard-card">

              <div className="practice-card-heading">
                <div>
                  <h2>⌨️ Start Typing</h2>
                  <p>
                    Keep typing until the timer finishes.
                  </p>
                </div>

                <span className="practice-status">
                  In Progress
                </span>
              </div>

              <VirtualKeyboard
                key={practiceKey}
                text={practiceText}
                duration={selectedTime * 60}
                restrictErrors={restrictErrors}
                showFingerColors={settings.showFingerColors}
                showKeyboard={settings.showKeyboard}
                autoScroll={settings.autoScroll}
                showText={true}
                showStats={settings.showStats}
                onProgress={handleProgress}
                onComplete={handleComplete}
              />

            </div>

          </div>

        )}

      </div>
    </div>
  );
};

export default FreehandPractice;