import React from "react";

const SettingToggle = ({ title, description, checked, onChange }) => (
  <div className="setting-option">
    <div className="setting-option-info">
      <h4>{title}</h4>
      <p>{description}</p>
    </div>

    <label className="setting-switch">
      <input
        type="checkbox"
        checked={Boolean(checked)}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="setting-slider" />
    </label>
  </div>
);

export default SettingToggle;
