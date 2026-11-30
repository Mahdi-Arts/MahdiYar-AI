
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { ChatInterface } from './components/ChatInterface';
import { ProposalView } from './components/ProposalView';
import { ProfileView } from './components/ProfileView';
import { PreviewView } from './components/PreviewView';
import { AppView } from './types';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { UserProvider } from './contexts/UserContext';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('chat');

  const renderView = () => {
    switch (currentView) {
      case 'chat':
        return <ChatInterface />;
      case 'proposal':
        return <ProposalView />;
      case 'profile':
        return <ProfileView onViewChange={setCurrentView} />;
      case 'preview':
        return <PreviewView />;
      default:
        return <ChatInterface />;
    }
  };

  return (
    <LanguageProvider>
      <ThemeProvider>
        <UserProvider>
          <Layout currentView={currentView} onViewChange={setCurrentView}>
            {renderView()}
          </Layout>
        </UserProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
