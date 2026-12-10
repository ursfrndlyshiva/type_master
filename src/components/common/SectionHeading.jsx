import React from "react";

const SectionHeading = ({ eyebrow, title, description, icon, className = "" }) => (
  <div className={`settings-section-heading ${className}`.trim()}>
    {icon && <span className="settings-icon">{icon}</span>}
    <div>
      {eyebrow && <span className="section-label">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  </div>
);

export default SectionHeading;
