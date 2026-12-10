
import React from "react";

const LessonCard = ({
  lesson,
  locked = false,
  completed = false,
  onClick,
}) => {
  return (
    <button
      type="button"
      className={`lesson-card ${
        locked ? "lesson-locked" : ""
      } ${completed ? "lesson-completed" : ""}`}
      onClick={onClick}
      disabled={locked}
    >
      {/* TOP */}
      <div className="lesson-card-top">
        <div className="lesson-icon">
          {locked ? "🔒" : completed ? "🏆" : "📖"}
        </div>

        <span className="lesson-level">
          LEVEL {lesson.level}
        </span>
      </div>

      {/* CONTENT */}
      <div className="lesson-info">
        <h3>{lesson.title}</h3>
        <p>{lesson.description}</p>
      </div>

      {/* FOOTER */}
      <div className="lesson-card-footer">
        <span>
          {completed
            ? "Completed"
            : locked
            ? "Complete previous level"
            : "Start Lesson"}
        </span>

        <span className="lesson-arrow">
          {completed ? "✓" : locked ? "🔒" : "→"}
        </span>
      </div>
    </button>
  );
};

export default LessonCard;
