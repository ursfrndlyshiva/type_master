import React from "react";

const EmptyState = ({ title, description, actionLabel, onAction, className = "practice-empty" }) => (
  <div className={className}>
    <h2>{title}</h2>
    <p>{description}</p>
    {actionLabel && onAction && (
      <button type="button" onClick={onAction}>{actionLabel}</button>
    )}
  </div>
);

export default EmptyState;
