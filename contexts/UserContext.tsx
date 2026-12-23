import { writeItem, readJson } from '../lib/storage';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { VoiceSettings } from '../types';

interface UserProfile {
  name: string;
  joinedAt: number;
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
  const [profile, setProfile] = useState<UserProfile>(() =>
    readJson('mahdiyar_user_profile', { name: '', joinedAt: Date.now() }));

  const [voiceSettings, setVoiceSettings] = useState<VoiceSettings>(() =>
    readJson('mahdiyar_voice_settings', { name: 'Kore', speed: 1.0 }));

  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  useEffect(() => {
    writeItem('mahdiyar_user_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    writeItem('mahdiyar_voice_settings', JSON.stringify(voiceSettings));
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
