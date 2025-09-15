import React, { useState } from 'react';
import { HomePage } from './pages/HomePage';
import { MatchChatPage } from './pages/MatchChatPage';

type Page = 'home' | 'match-chat';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedMatchId, setSelectedMatchId] = useState<string>('');

  const handleMatchSelect = (matchId: string) => {
    setSelectedMatchId(matchId);
    setCurrentPage('match-chat');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedMatchId('');
  };

  return (
    <div className="min-h-screen bg-bg">
      {currentPage === 'home' && (
        <HomePage onMatchSelect={handleMatchSelect} />
      )}
      
      {currentPage === 'match-chat' && (
        <MatchChatPage 
          matchId={selectedMatchId}
          onBack={handleBackToHome}
        />
      )}
    </div>
  );
}

export default App;