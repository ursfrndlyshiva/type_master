import React from "react";

const ProgressBar = ({
  value = 0,
  className = "progress-bar",
  fillClassName = "progress-fill",
  label,
}) => {
  const percentage = Math.min(100, Math.max(0, Number(value) || 0));

  return (
    <div
      className={className}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percentage)}
      aria-label={label || "Progress"}
    >
      <div
        className={fillClassName}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

export default ProgressBar;
