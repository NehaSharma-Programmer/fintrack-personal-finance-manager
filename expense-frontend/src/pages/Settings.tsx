
import { useState } from "react";
import {
  User,
  Bell,
  Shield,
  Palette,
  Save,
} from "lucide-react";
import Navbar from "../components/Navbar";
import "./Settings.css";

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  return (
    <div className="app-layout">
      <Navbar />

      <main className="page-content settings-page">

        <div className="page-header">
          <div>
            <h1>Settings</h1>
            <p>Manage your FinTrack preferences.</p>
          </div>
        </div>

        <div className="settings-layout">

          <div className="settings-menu">

            <div className="settings-menu-item active">
              <User size={18} />
              Profile
            </div>

            <div className="settings-menu-item">
              <Bell size={18} />
              Notifications
            </div>

            <div className="settings-menu-item">
              <Shield size={18} />
              Security
            </div>

            <div className="settings-menu-item">
              <Palette size={18} />
              Appearance
            </div>

          </div>

          <div className="settings-panel">

            <div className="settings-section">

              <h2>Profile Information</h2>
              <p>Update your personal information.</p>

              <div className="profile-avatar">
                N
              </div>

              <div className="form-grid">

                <div className="form-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    defaultValue="Neha Sharma"
                  />
                </div>

                <div className="form-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    defaultValue="postman@gmail.com"
                  />
                </div>

              </div>

            </div>

            <div className="settings-section">

              <h2>Preferences</h2>
              <p>Customize how FinTrack works for you.</p>

              <div className="preference-row">

                <div>
                  <strong>Monthly notifications</strong>
                  <span>
                    Receive reminders about your spending.
                  </span>
                </div>

                <button
                  className={`toggle ${
                    notifications ? "on" : ""
                  }`}
                  onClick={() =>
                    setNotifications(!notifications)
                  }
                >
                  <span />
                </button>

              </div>

            </div>

            <button
              className="save-settings"
              onClick={handleSave}
            >
              <Save size={18} />
              {saved ? "Saved Successfully" : "Save Changes"}
            </button>

          </div>

        </div>

      </main>
    </div>
  );
}

export default Settings;