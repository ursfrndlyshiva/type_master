import React, { useCallback, useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";

import Banner from "../components/Banner";
import QuickLinks from "../components/QuickLinks";
import ProgressBar from "../components/common/ProgressBar";
import { dashboardQuickLinks } from "../data/navigation";
import { allLessons } from "../data/Lessons";
import {
  getTypingProgress,
  subscribeToDashboard,
  STORAGE_KEYS,
  readJSON,
} from "../utils/storage";
import { findWeakKeys } from "../utils/typingCalculations";
import "../styles.css";

const DAILY_GOAL_CHARACTERS = 500;

const getSnapshot = () => {
  const progress = getTypingProgress();
  const sessions = Array.isArray(progress.sessions) ? progress.sessions : [];
  const completedLessonIds = Array.isArray(progress.completedLessonIds)
    ? progress.completedLessonIds
    : [];
  const today = new Date().toDateString();
  const todaysSessions = sessions.filter(
    (session) => new Date(session.timestamp).toDateString() === today
  );
  const bestWpm = sessions.reduce((best, session) => Math.max(best, Number(session.wpm) || 0), 0);
  const accuracySamples = sessions.filter((session) => Number.isFinite(Number(session.accuracy)));
  const averageAccuracy = accuracySamples.length
    ? accuracySamples.reduce((sum, session) => sum + Number(session.accuracy), 0) / accuracySamples.length
    : 0;
  const todayCharacters = todaysSessions.reduce((sum, session) => sum + (Number(session.correct) || 0), 0);
  const keyStats = readJSON(STORAGE_KEYS.weakKeys, {});

  return {
    sessions,
    completedLessonIds,
    totalXp: Number(progress.totalXp) || sessions.reduce((sum, session) => sum + (Number(session.xp) || 0), 0),
    bestWpm,
    averageAccuracy,
    todayCharacters,
    dailyProgress: Math.min(100, (todayCharacters / DAILY_GOAL_CHARACTERS) * 100),
    weakKeys: findWeakKeys(keyStats, { minimumAttempts: 3, accuracyThreshold: 85, fallbackCount: 3 }).filter((item) => item.accuracy < 100),
  };
};

const formatDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently";
  return date.toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
};

const Dashboard = () => {
  const [snapshot, setSnapshot] = useState(getSnapshot);
  const refresh = useCallback(() => setSnapshot(getSnapshot()), []);

  useEffect(() => subscribeToDashboard(refresh), [refresh]);

  const nextLesson = useMemo(
    () => allLessons.find((lesson) => !snapshot.completedLessonIds.includes(lesson.id)) || null,
    [snapshot.completedLessonIds]
  );
  const completedCount = snapshot.completedLessonIds.length;
  const lessonProgress = allLessons.length ? (completedCount / allLessons.length) * 100 : 0;
  const level = Math.floor(snapshot.totalXp / 250) + 1;
  const recentSessions = [...snapshot.sessions].slice(-5).reverse();

  return (
    <div className="dashboard">
      <Banner />

      <section className="levels dashboard-live-stats">
        <div className="card-container">
          <div className="card-header">TOTAL XP</div>
          <div className="card-content">{snapshot.totalXp.toLocaleString()}</div>
          <div className="card-footer">Level {level} · {250 - (snapshot.totalXp % 250)} XP to next level</div>
        </div>
        <div className="card-container">
          <div className="card-header">BEST SPEED</div>
          <div className="card-content">{snapshot.bestWpm.toFixed(1)} <small>WPM</small></div>
          <div className="card-footer">Your fastest saved session</div>
        </div>
        <div className="card-container">
          <div className="card-header">AVERAGE ACCURACY</div>
          <div className="card-content">{snapshot.averageAccuracy.toFixed(1)}<small>%</small></div>
          <div className="card-footer">Across {snapshot.sessions.length} saved sessions</div>
        </div>
        <div className="card-container">
          <div className="card-header">LESSONS COMPLETED</div>
          <div className="card-content">{completedCount}<small> / {allLessons.length}</small></div>
          <div className="card-footer">{Math.max(0, allLessons.length - completedCount)} lessons remaining</div>
        </div>
      </section>

      <section className="dashboard-daily-goal">
        <div className="dashboard-goal-heading">
          <div>
            <p className="section-label">DAILY PRACTICE</p>
            <h2>Today's typing goal</h2>
          </div>
          <strong>{Math.min(snapshot.todayCharacters, DAILY_GOAL_CHARACTERS)} / {DAILY_GOAL_CHARACTERS} characters</strong>
        </div>
        <ProgressBar value={snapshot.dailyProgress} label="Daily typing goal progress" />
        <p>{snapshot.dailyProgress >= 100 ? "Daily goal completed. Great work!" : `${Math.max(0, DAILY_GOAL_CHARACTERS - snapshot.todayCharacters)} more correct characters to reach your goal.`}</p>
      </section>

      <section className="continue-section">
        <div className="section-heading">
          <p className="section-label">YOUR NEXT STEP</p>
          <h2 className="section-title">Pick up where you left off</h2>
        </div>
        {nextLesson ? (
          <div className="dashboard-lesson-card">
            <div className="dashboard-lesson-icon">📖</div>
            <div className="dashboard-lesson-content">
              <p className="dashboard-lesson-level">{nextLesson.category || "TYPING LESSON"}</p>
              <h3 className="dashboard-lesson-title">{nextLesson.title}</h3>
              <p className="dashboard-lesson-description">{nextLesson.description}</p>
              <small className="dashboard-lesson-progress-text">Overall curriculum progress: {completedCount} of {allLessons.length} lessons</small>
              <ProgressBar className="dashboard-lesson-progress-bar" fillClassName="dashboard-lesson-progress-fill" value={lessonProgress} label="Lesson completion" />
            </div>
            <NavLink to="/lessons" className="dashboard-lesson-button">Start lesson →</NavLink>
          </div>
        ) : (
          <div className="dashboard-lesson-card">
            <div className="dashboard-lesson-content"><h3 className="dashboard-lesson-title">All lessons completed!</h3><p className="dashboard-lesson-description">Keep your skills sharp with a typing test.</p></div>
            <NavLink to="/tests" className="dashboard-lesson-button">Take a test →</NavLink>
          </div>
        )}
      </section>

      <section className="dashboard-insights-grid">
        <div className="dashboard-insight-panel">
          <div className="section-heading"><p className="section-label">KEYBOARD INSIGHT</p><h2 className="section-title">Keys to improve</h2></div>
          {snapshot.weakKeys.length ? (
            <div className="dashboard-weak-keys">
              {snapshot.weakKeys.slice(0, 5).map((item) => <span key={item.letter} title={`${item.attempts} attempts`}>{item.letter.toUpperCase()} <small>{item.accuracy}%</small></span>)}
            </div>
          ) : <p className="dashboard-muted">Complete a weak-key assessment or typing sessions to build your key accuracy report.</p>}
          <NavLink to="/weak-keys" className="dashboard-text-link">View key analysis →</NavLink>
        </div>

        <div className="dashboard-insight-panel">
          <div className="section-heading"><p className="section-label">RECENT ACTIVITY</p><h2 className="section-title">Latest sessions</h2></div>
          {recentSessions.length ? (
            <div className="dashboard-recent-list">
              {recentSessions.map((session) => (
                <div className="dashboard-recent-item" key={session.id}>
                  <div><strong>{session.title}</strong><small>{formatDate(session.timestamp)}</small></div>
                  <span>{Number(session.wpm || 0).toFixed(1)} WPM</span>
                </div>
              ))}
            </div>
          ) : <p className="dashboard-muted">Your completed practice and test sessions will appear here.</p>}
        </div>
      </section>

      <div className="dashboard-curriculum-progress"><span>Curriculum progress</span><strong>{Math.round(lessonProgress)}%</strong></div>
      <ProgressBar value={lessonProgress} label="Overall curriculum progress" />

      <section className="quick-links">
        {dashboardQuickLinks.map((item) => <QuickLinks key={item.link} {...item} />)}
      </section>
    </div>
  );
};

export default Dashboard;
