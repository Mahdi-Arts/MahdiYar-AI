
import React, { createContext, useContext, useState, useEffect } from 'react';
import { VoiceSettings } from '../types';

interface UserProfile {
  name: string;
  joinedAt: number;
  avatar?: string;
}

interface UserContextType {
  profile: UserProfile;
  updateProfile: (profile: Partial<UserProfile>) => void;
  voiceSettings: VoiceSettings;
  setVoiceSettings: (settings: VoiceSettings) => void;
  activeSessionId: string | null;
  setActiveSessionId: (id: string | null) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mahdiyar_user_profile');
      if (saved) return JSON.parse(saved);
    }
    return { name: '', joinedAt: Date.now() };
  });

  const [voiceSettings, setVoiceSettings] = useState<VoiceSettings>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mahdiyar_voice_settings');
      if (saved) return JSON.parse(saved);
    }
    return { name: 'Kore', speed: 1.0 };
  });

  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('mahdiyar_user_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('mahdiyar_voice_settings', JSON.stringify(voiceSettings));
  }, [voiceSettings]);

  const updateProfile = (newProfile: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...newProfile }));
  };

  return (
    <UserContext.Provider value={{ profile, updateProfile, voiceSettings, setVoiceSettings, activeSessionId, setActiveSessionId }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
