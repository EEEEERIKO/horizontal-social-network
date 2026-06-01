import React, { useState } from 'react';

interface ToggleSwitchProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  label: string;
  description?: string;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ enabled, onChange, label, description }) => {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="flex-1">
        <p className="text-white font-medium">{label}</p>
        {description && <p className="text-white/60 text-sm mt-0.5">{description}</p>}
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          enabled ? 'bg-orange-500' : 'bg-white/20'
        }`}
      >
        <div
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
            enabled ? 'transform translate-x-6' : ''
          }`}
        />
      </button>
    </div>
  );
};

interface NavigationItemProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onClick: () => void;
  destructive?: boolean;
}

const NavigationItem: React.FC<NavigationItemProps> = ({ icon, label, value, onClick, destructive = false }) => {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between py-4 hover:bg-white/5 transition-colors rounded-lg px-2 -mx-2"
    >
      <div className="flex items-center gap-3">
        <div className={`${destructive ? 'text-red-500' : 'text-white/70'}`}>
          {icon}
        </div>
        <span className={`font-medium ${destructive ? 'text-red-500' : 'text-white'}`}>
          {label}
        </span>
      </div>
      <div className="flex items-center gap-2">
        {value && <span className="text-white/50 text-sm">{value}</span>}
        <svg
          className={`w-5 h-5 ${destructive ? 'text-red-500/70' : 'text-white/50'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </button>
  );
};

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, children }) => {
  return (
    <div className="backdrop-blur-md bg-white/10 rounded-2xl p-6 border border-white/20 shadow-lg">
      <h2 className="text-xl font-semibold text-white mb-4">{title}</h2>
      <div className="divide-y divide-white/10">
        {children}
      </div>
    </div>
  );
};

export const SettingsScreen: React.FC = () => {
  const [autoplay, setAutoplay] = useState(true);
  const [hdQuality, setHdQuality] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [profileVisible, setProfileVisible] = useState(true);

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="mb-6 backdrop-blur-md bg-white/10 rounded-2xl p-6 border border-white/20 shadow-lg">
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="text-white/70 mt-1">Manage your account and preferences</p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Account Section */}
        <Section title="Account">
          <NavigationItem
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            }
            label="Email"
            value="user@example.com"
            onClick={() => console.log('Change email')}
          />
          <NavigationItem
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                />
              </svg>
            }
            label="Password"
            onClick={() => console.log('Change password')}
          />
          <NavigationItem
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            }
            label="Delete Account"
            onClick={() => console.log('Delete account')}
            destructive
          />
        </Section>

        {/* Preferences Section */}
        <Section title="Preferences">
          <ToggleSwitch
            enabled={autoplay}
            onChange={setAutoplay}
            label="Autoplay Videos"
            description="Automatically play videos when scrolling"
          />
          <ToggleSwitch
            enabled={hdQuality}
            onChange={setHdQuality}
            label="HD Quality"
            description="Use high definition for video playback"
          />
          <ToggleSwitch
            enabled={notifications}
            onChange={setNotifications}
            label="Notifications"
            description="Receive updates about messages and opportunities"
          />
        </Section>

        {/* Privacy Section */}
        <Section title="Privacy">
          <ToggleSwitch
            enabled={profileVisible}
            onChange={setProfileVisible}
            label="Profile Visibility"
            description="Allow others to view your profile"
          />
          <NavigationItem
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                />
              </svg>
            }
            label="Blocked Users"
            value="0"
            onClick={() => console.log('Manage blocked users')}
          />
        </Section>

        {/* About Section */}
        <Section title="About">
          <NavigationItem
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            label="App Version"
            value="1.0.0"
            onClick={() => console.log('Version info')}
          />
          <NavigationItem
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            }
            label="Terms of Service"
            onClick={() => console.log('View terms')}
          />
          <NavigationItem
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            }
            label="Privacy Policy"
            onClick={() => console.log('View privacy policy')}
          />
        </Section>
      </div>
    </div>
  );
};
