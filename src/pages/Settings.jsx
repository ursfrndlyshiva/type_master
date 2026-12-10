import React from "react";
import "../styles.css";
import SettingToggle from "../components/common/SettingToggle";
import SectionHeading from "../components/common/SectionHeading";
import { useAppSettings } from "../hooks/useAppSettings";

const Settings = () => {
  const { settings, updateSetting, resetSettings } = useAppSettings();

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <p className="settings-eyebrow">SYSTEM / PREFERENCES</p>
          <h1>Settings</h1>
          <p className="settings-subtitle">Customize your typing experience.</p>
        </div>
        <div className="settings-header-icon">⚙</div>
      </div>

      <section className="settings-section">
        <SectionHeading icon="⌨️" title="Typing preferences"
          description="Control how typing practice behaves." />
        <div className="settings-card">
          <SettingToggle title="Restrict incorrect keys"
            description="Prevent moving forward until you press the correct character."
            checked={settings.restrictErrors}
            onChange={(value) => updateSetting("restrictErrors", value)} />
          <SettingToggle title="Follow current character"
            description="Automatically scroll the text to keep your current character visible."
            checked={settings.autoScroll}
            onChange={(value) => updateSetting("autoScroll", value)} />
        </div>
      </section>

      <section className="settings-section">
        <SectionHeading icon="🖥️" title="Virtual keyboard"
          description="Customize your on-screen keyboard." />
        <div className="settings-card">
          <SettingToggle title="Show virtual keyboard"
            description="Display the keyboard during practice and tests."
            checked={settings.showKeyboard}
            onChange={(value) => updateSetting("showKeyboard", value)} />
          <SettingToggle title="Show finger colors"
            description="Use different colors to identify which finger should press each key."
            checked={settings.showFingerColors}
            onChange={(value) => updateSetting("showFingerColors", value)} />
          <SettingToggle title="Show live statistics"
            description="Display typing speed, accuracy, errors, and progress."
            checked={settings.showStats}
            onChange={(value) => updateSetting("showStats", value)} />
        </div>
      </section>

      <section className="settings-section">
        <SectionHeading icon="⏱️" title="Test preferences"
          description="Choose your default typing test duration." />
        <div className="setting-option">
          <div className="setting-option-info">
            <h3>Default test duration</h3>
            <p>Used when you open the tests page.</p>
          </div>
          <select className="settings-select" value={settings.testDuration}
            onChange={(event) => updateSetting("testDuration", Number(event.target.value))}>
            <option value={60}>1 minute</option>
            <option value={180}>3 minutes</option>
            <option value={300}>5 minutes</option>
          </select>
        </div>
      </section>

      <section className="settings-reset-section">
        <div>
          <h2>Reset preferences</h2>
          <p>Restore settings without deleting your lessons or typing progress.</p>
        </div>
        <button className="settings-reset-button" onClick={resetSettings}>Reset settings</button>
      </section>

      <div className="settings-footer">
        <span>LOCAL CONFIGURATION</span>
        <span>Changes are saved automatically on this device.</span>
      </div>
    </div>
  );
};

export default Settings;
