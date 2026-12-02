import { useState } from "react";
import {
  FaCog,
  FaBell,
  FaLock,
  FaGlobe,
  FaMoon,
  FaSun,
  FaSignOutAlt,
  FaSave,
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import "../styles/Settings.css";

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("English");

  const [showPassword, setShowPassword] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // ==========================
  // SAVE SETTINGS
  // ==========================
  const saveSettings = () => {
    const settings = {
      notifications,
      emailNotifications,
      darkMode,
      language,
    };

    localStorage.setItem(
      "bankingSettings",
      JSON.stringify(settings)
    );

    alert("Settings saved successfully!");
  };

  // ==========================
  // CHANGE PASSWORD
  // ==========================
  const changePassword = () => {
    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      alert("Please fill all password fields.");
      return;
    }

    if (
      passwordData.newPassword !==
      passwordData.confirmPassword
    ) {
      alert("New passwords do not match.");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      alert(
        "Password must contain at least 6 characters."
      );
      return;
    }

    alert("Password changed successfully!");

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="settings-layout">

      {/* ==========================
          SIDEBAR
      ========================== */}
      <Sidebar />


      {/* ==========================
          MAIN CONTENT
      ========================== */}
      <main className="settings-page">

        {/* HEADER */}
        <div className="settings-header">

          <div>
            <h1>
              <FaCog /> Settings
            </h1>

            <p>
              Manage your Virtual Banking Assistant
              preferences
            </p>
          </div>

        </div>


        {/* ==========================
            PREFERENCES
        ========================== */}
        <section className="settings-card">

          <div className="settings-card-header">

            <div className="settings-section-icon">
              <FaBell />
            </div>

            <div>
              <h2>Preferences</h2>
              <p>
                Customize your assistant experience
              </p>
            </div>

          </div>


          {/* Notifications */}
          <div className="setting-row">

            <div className="setting-info">

              <FaBell />

              <div>
                <h3>Push Notifications</h3>

                <p>
                  Receive notifications about policy
                  updates and important banking information.
                </p>
              </div>

            </div>

            <label className="switch">

              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) =>
                  setNotifications(e.target.checked)
                }
              />

              <span className="slider"></span>

            </label>

          </div>


          {/* Email Notifications */}
          <div className="setting-row">

            <div className="setting-info">

              <FaBell />

              <div>
                <h3>Email Notifications</h3>

                <p>
                  Receive important banking updates
                  through email.
                </p>
              </div>

            </div>

            <label className="switch">

              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) =>
                  setEmailNotifications(
                    e.target.checked
                  )
                }
              />

              <span className="slider"></span>

            </label>

          </div>


          {/* Language */}
          <div className="setting-row">

            <div className="setting-info">

              <FaGlobe />

              <div>
                <h3>Language</h3>

                <p>
                  Select the language for the
                  banking assistant.
                </p>
              </div>

            </div>

            <select
              value={language}
              onChange={(e) =>
                setLanguage(e.target.value)
              }
              className="language-select"
            >

              <option value="English">
                English
              </option>

              <option value="Hindi">
                Hindi
              </option>

              <option value="Gujarati">
                Gujarati
              </option>

            </select>

          </div>


          {/* Dark Mode */}
          <div className="setting-row">

            <div className="setting-info">

              {darkMode ? (
                <FaMoon />
              ) : (
                <FaSun />
              )}

              <div>
                <h3>Dark Mode</h3>

                <p>
                  Change the appearance of the
                  banking assistant.
                </p>
              </div>

            </div>

            <label className="switch">

              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) =>
                  setDarkMode(e.target.checked)
                }
              />

              <span className="slider"></span>

            </label>

          </div>


          {/* SAVE BUTTON */}
          <button
            className="save-settings-btn"
            onClick={saveSettings}
          >

            <FaSave />

            Save Preferences

          </button>

        </section>


        {/* ==========================
            SECURITY
        ========================== */}
        <section className="settings-card">

          <div className="settings-card-header">

            <div className="settings-section-icon">
              <FaLock />
            </div>

            <div>
              <h2>Security</h2>

              <p>
                Manage your account security
              </p>
            </div>

          </div>


          {/* Current Password */}
          <div className="password-field">

            <label>
              Current Password
            </label>

            <input
              type="password"
              placeholder="Enter current password"
              value={passwordData.currentPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  currentPassword:
                    e.target.value,
                })
              }
            />

          </div>


          {/* New Password */}
          <div className="password-field">

            <label>
              New Password
            </label>

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Enter new password"
              value={passwordData.newPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  newPassword:
                    e.target.value,
                })
              }
            />

          </div>


          {/* Confirm Password */}
          <div className="password-field">

            <label>
              Confirm New Password
            </label>

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Confirm new password"
              value={
                passwordData.confirmPassword
              }
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  confirmPassword:
                    e.target.value,
                })
              }
            />

          </div>


          {/* Show Password */}
          <label className="show-password">

            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) =>
                setShowPassword(
                  e.target.checked
                )
              }
            />

            Show password

          </label>


          <button
            className="change-password-btn"
            onClick={changePassword}
          >

            <FaLock />

            Change Password

          </button>

        </section>


        {/* ==========================
            ACCOUNT
        ========================== */}
        <section className="settings-card account-card">

          <div className="settings-card-header">

            <div className="settings-section-icon">
              <FaSignOutAlt />
            </div>

            <div>
              <h2>Account</h2>

              <p>
                Manage your account preferences
              </p>
            </div>

          </div>


          <div className="account-info">

            <h3>Virtual Banking Account</h3>

            <p>
              Your account information and banking
              preferences are securely stored.
            </p>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Settings;