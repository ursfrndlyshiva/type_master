import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import LessonCard from "../components/LessonCard";
import { categories, lessonSections } from "../data/Lessons";

import ProgressBar from "../components/common/ProgressBar";
import { getCompletedLessonIds } from "../utils/storage";

import "../styles.css";
import "sweetalert2/dist/sweetalert2.min.css";

const Lessons = () => {
  const [activeCategory, setActiveCategory] = useState("All Lessons");

  const navigate = useNavigate();

  // =====================================
  // GET ALL LESSONS IN CURRICULUM ORDER
  // =====================================

  const allLessons = useMemo(
    () => lessonSections.flatMap((section) => section.lessons),
    []
  );

  // =====================================
  // LOAD SAVED PROGRESS
  // =====================================

  const [completedLessons] = useState(() =>
    getCompletedLessonIds()
  );

  // =====================================
  // CHECK WHETHER A LESSON IS UNLOCKED
  // =====================================

  const isLessonUnlocked = (lessonIndex) => {
    if (lessonIndex === 0) return true;

    if (lessonIndex < 0) return false;

    const previousLesson = allLessons[lessonIndex - 1];

    return completedLessons.includes(previousLesson.id);
  };

  // =====================================
  // HANDLE LESSON CLICK
  // =====================================

  const handleLessonClick = (lesson, locked) => {
    if (locked) {
      Swal.fire({
        title: "🔒 Lesson Locked!",
        text: "Complete the previous lesson to unlock this lesson.",
        icon: "info",
        confirmButtonText: "Got it",
        confirmButtonColor: "#2d8cff",
        background: "#101827",
        color: "#f5f8ff",
      });

      return;
    }

    navigate("/practice", {
      state: { lesson },
    });
  };

  // =====================================
  // FILTER LESSONS BY CATEGORY
  // =====================================

  const filteredSections = useMemo(
    () =>
      lessonSections.map((section) => ({
        ...section,

        lessons: section.lessons.filter((lesson) => {
          return (
            activeCategory === "All Lessons" ||
            lesson.type === activeCategory
          );
        }),
      })),
    [activeCategory]
  );

  // =====================================
  // PROGRESS CALCULATIONS
  // =====================================

  const completedCount = completedLessons.length;

  const totalLessons = allLessons.length;

  const remainingLessons = Math.max(
    totalLessons - completedCount,
    0
  );

  const progressPercentage = totalLessons
    ? (completedCount / totalLessons) * 100
    : 0;

  // =====================================
  // RENDER
  // =====================================

  return (
    <div className="lessons-page">
      <div className="lessons-container">

        {/* HEADER */}

        <div className="lessons-heading">
          <span className="section-label">
            YOUR TYPING ADVENTURE
          </span>

          <h1>Unlock your typing journey.</h1>

          <p>
            Complete each level to unlock the next challenge.
            Improve your speed and accuracy as you progress.
          </p>
        </div>

        {/* GAME PROGRESS */}

        <div className="game-progress-card">

          <div className="game-progress-top">

            <div>
              <span className="section-label">
                YOUR PROGRESS
              </span>

              <h2>
                {completedCount} / {totalLessons} Levels Completed
              </h2>
            </div>

            <div className="game-progress-icon">
              🏆
            </div>

          </div>

          <ProgressBar
            className="game-progress-track"
            fillClassName="game-progress-fill"
            value={progressPercentage}
            label="Completed lessons"
          />

          <p>
            {remainingLessons} levels remaining
          </p>

        </div>

        {/* CATEGORY FILTERS */}

        <div className="lesson-filters">

          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}

        </div>

        {/* LESSON SECTIONS */}

        {filteredSections.map((section) => {

          if (section.lessons.length === 0) return null;

          return (
            <section
              className="lesson-section"
              key={section.category}
            >

              <span className="section-label">
                {section.category.toUpperCase()}
              </span>

              <h2>{section.category}</h2>

              <div className="lesson-grid">

                {section.lessons.map((lesson) => {

                  const lessonIndex = allLessons.findIndex(
                    (item) => item.id === lesson.id
                  );

                  const unlocked = isLessonUnlocked(
                    lessonIndex
                  );

                  const completed = completedLessons.includes(
                    lesson.id
                  );

                  return (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      locked={!unlocked}
                      completed={completed}
                      onClick={() =>
                        handleLessonClick(lesson, !unlocked)
                      }
                    />
                  );
                })}

              </div>

            </section>
          );
        })}

        {/* EMPTY FILTER RESULT */}

        {filteredSections.every(
          (section) => section.lessons.length === 0
        ) && (
          <div className="lessons-empty">
            <span>📚</span>
            <h2>No lessons found</h2>
            <p>Try selecting another category.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Lessons;