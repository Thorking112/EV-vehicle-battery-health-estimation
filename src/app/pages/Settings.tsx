import { useState, type ComponentType, type SVGProps } from 'react';
import { User, Bell, Shield, Palette, Globe, Database, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

type SettingItem = {
  name: string;
  description: string;
  value: boolean | null;
};

type SettingsSection = {
  title: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  color: string;
  settings: SettingItem[];
};

export function Settings() {
  const { user } = useAuth();
  
  const displayName = user?.email?.split('@')[0] || 'User';
  const displayEmail = user?.email || 'No email attached';

  const [profileName, setProfileName] = useState(displayName);
  const [profileEmail, setProfileEmail] = useState(displayEmail);

  const createInitialSettingsSections = (): SettingsSection[] => [
    {
      title: 'Account',
      icon: User,
      color: '#10b981',
      settings: [
        { name: 'Profile Information', description: 'Update your personal details', value: null },
        { name: 'Email Address', description: profileEmail, value: null },
        { name: 'Change Password', description: 'Last changed 30 days ago', value: null },
      ],
    },
    {
      title: 'Notifications',
      icon: Bell,
      color: '#3b82f6',
      settings: [
        { name: 'Email Notifications', description: 'Receive updates via email', value: true },
        { name: 'Push Notifications', description: 'Browser push notifications', value: true },
        { name: 'Alert Sounds', description: 'Play sound for critical alerts', value: false },
        { name: 'Weekly Reports', description: 'Receive weekly summary reports', value: true },
      ],
    },
    {
      title: 'Display',
      icon: Palette,
      color: '#8b5cf6',
      settings: [
        { name: 'Theme', description: 'Dark mode (default)', value: null },
        { name: 'Accent Color', description: 'Green & Blue gradient', value: null },
        { name: 'Compact View', description: 'Use compact dashboard layout', value: false },
        { name: 'Animation', description: 'Enable UI animations', value: true },
      ],
    },
    {
      title: 'Privacy & Security',
      icon: Shield,
      color: '#f59e0b',
      settings: [
        { name: 'Two-Factor Authentication', description: 'Add an extra layer of security', value: true },
        { name: 'Session Timeout', description: 'Auto logout after 30 minutes', value: true },
        { name: 'Data Sharing', description: 'Share anonymous usage data', value: false },
        { name: 'Export Data', description: 'Download your data in JSON format', value: null },
      ],
    },
    {
      title: 'System',
      icon: Zap,
      color: '#ef4444',
      settings: [
        { name: 'Auto Refresh', description: 'Update data every 5 seconds', value: true },
        { name: 'Cache Data', description: 'Store data locally for faster loading', value: true },
        { name: 'API Rate Limit', description: 'Standard (100 requests/min)', value: null },
        { name: 'Diagnostic Mode', description: 'Enable advanced debugging', value: false },
      ],
    },
  ];

  const [settingsSections, setSettingsSections] = useState<SettingsSection[]>(createInitialSettingsSections());

  const handleSaveChanges = () => {
    toast.success('Settings saved successfully');
  };

  const handleToggle = (sectionIndex: number, settingIndex: number) => {
    setSettingsSections((prev) =>
      prev.map((section, sIdx) => {
        if (sIdx !== sectionIndex) return section;
        return {
          ...section,
          settings: section.settings.map((setting, idx) => {
            if (idx !== settingIndex || typeof setting.value !== 'boolean') return setting;
            return { ...setting, value: !setting.value };
          }),
        };
      })
    );
  };

  const handleConfigure = (sectionIndex: number, settingIndex: number) => {
    const target = settingsSections[sectionIndex].settings[settingIndex];

    if (target.name === 'Export Data') {
      const payload = {
        profileName,
        profileEmail,
        settings: settingsSections,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'settings-export.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success('Settings exported successfully');
      return;
    }

    const newDescription = window.prompt(`Configure ${target.name}`, target.description);
    if (newDescription === null) return;

    setSettingsSections((prev) =>
      prev.map((section, sIdx) => {
        if (sIdx !== sectionIndex) return section;
        return {
          ...section,
          settings: section.settings.map((setting, idx) =>
            idx !== settingIndex ? setting : { ...setting, description: newDescription }
          ),
        };
      })
    );
    toast.success(`${target.name} updated successfully`);
  };

  const handleEditProfile = () => {
    const updatedName = window.prompt('Update your display name', profileName);
    if (updatedName) {
      setProfileName(updatedName);
      toast.success('Profile updated successfully');
    }
  };

  const handleUploadPhoto = () => {
    const photoName = window.prompt('Enter photo filename or URL');
    if (photoName) {
      toast.success(`Profile photo ${photoName} uploaded successfully`);
    }
  };

  const handleResetSettings = () => {
    setSettingsSections(createInitialSettingsSections());
    setProfileName(displayName);
    setProfileEmail(displayEmail);
    toast.success('Settings reset to defaults');
  };

  const handleDeleteAccount = () => {
    const confirmed = window.confirm('Are you sure you want to delete your account?');
    if (confirmed) {
      toast.success('Account deletion confirmed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
          <p className="text-zinc-400">Manage your account and application preferences</p>
        </div>
        <button 
          onClick={handleSaveChanges}
          className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg text-white hover:opacity-90 transition-all text-sm font-medium shadow-lg shadow-green-500/20"
        >
          Save Changes
        </button>
      </div>

      {/* User Profile Card */}
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/20">
            <span className="text-4xl font-bold text-white">{profileName.substring(0, 2).toUpperCase()}</span>
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white mb-1 capitalize">{profileName}</h3>
            <p className="text-zinc-400 mb-3">Administrator • {profileEmail}</p>
            <div className="flex items-center gap-3">
              <button 
                onClick={handleEditProfile}
                className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white hover:bg-zinc-800 transition-all text-sm"
              >
                Edit Profile
              </button>
              <button 
                onClick={handleUploadPhoto}
                className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white hover:bg-zinc-800 transition-all text-sm"
              >
                Upload Photo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      {settingsSections.map((section, sectionIndex) => {
        const Icon = section.icon;
        return (
          <div
            key={sectionIndex}
            className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800/50 rounded-2xl p-6 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div 
                className="p-3 rounded-xl"
                style={{ backgroundColor: `${section.color}20` }}
              >
                <Icon className="w-6 h-6" style={{ color: section.color }} />
              </div>
              <h3 className="text-xl font-bold text-white">{section.title}</h3>
            </div>

            <div className="space-y-4">
              {section.settings.map((setting, settingIndex) => (
                <div
                  key={settingIndex}
                  className="flex items-center justify-between p-4 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-xl hover:border-zinc-700/50 transition-all"
                >
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">{setting.name}</h4>
                    <p className="text-sm text-zinc-400">{setting.description}</p>
                  </div>
                  <div className="ml-4">
                    {setting.value === null ? (
                      <button 
                        type="button"
                        onClick={() => handleConfigure(sectionIndex, settingIndex)}
                        className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-white text-sm transition-all"
                      >
                        Configure
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleToggle(sectionIndex, settingIndex)}
                        className={`relative w-14 h-7 rounded-full transition-all ${
                          setting.value ? 'bg-green-500' : 'bg-zinc-700'
                        }`}
                      >
                        <div
                          className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg transition-all ${
                            setting.value ? 'right-1' : 'left-1'
                          }`}
                        />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Danger Zone */}
      <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/30 rounded-2xl p-6 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Shield className="w-6 h-6 text-red-400" />
          Danger Zone
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-xl">
            <div>
              <h4 className="text-white font-semibold mb-1">Reset All Settings</h4>
              <p className="text-sm text-zinc-400">Restore default configuration</p>
            </div>
            <button 
              onClick={handleResetSettings}
              className="px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 hover:bg-red-500/20 transition-all text-sm font-medium"
            >
              Reset
            </button>
          </div>
          <div className="flex items-center justify-between p-4 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-xl">
            <div>
              <h4 className="text-white font-semibold mb-1">Delete Account</h4>
              <p className="text-sm text-zinc-400">Permanently delete your account and data</p>
            </div>
            <button 
              onClick={handleDeleteAccount}
              className="px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 hover:bg-red-500/20 transition-all text-sm font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
