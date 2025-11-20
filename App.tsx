
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { ChatInterface } from './components/ChatInterface';
import { ProposalView } from './components/ProposalView';
import { AppView } from './types';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('chat');

  return (
    <LanguageProvider>
      <ThemeProvider>
        <Layout currentView={currentView} onViewChange={setCurrentView}>
          {currentView === 'chat' ? <ChatInterface /> : <ProposalView />}
        </Layout>
      </ThemeProvider>
    </LanguageProvider>
  );
}
