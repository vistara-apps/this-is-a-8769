import React, { useState, useEffect } from 'react';
import { ArrowLeft, Users, Share, Star } from 'lucide-react';
import { AppShell } from '../components/ui/AppShell';
import { MatchCard } from '../components/matches/MatchCard';
import { MatchChatItem } from '../components/chat/MatchChatItem';
import { ChatInput } from '../components/chat/ChatInput';
import { PremiumUpgradeModal } from '../components/premium/PremiumUpgradeModal';
import { mockMatches, mockChatMessages, mockUsers } from '../data/mockData';
import { ChatMessage } from '../types';

interface MatchChatPageProps {
  matchId?: string;
  onBack?: () => void;
}

export const MatchChatPage: React.FC<MatchChatPageProps> = ({ 
  matchId = '1', 
  onBack 
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const match = mockMatches.find(m => m.matchId === matchId);
  const currentUser = mockUsers[0]; // Simulate current user

  useEffect(() => {
    // Simulate real-time messages
    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance every 5 seconds
        const newMessage: ChatMessage = {
          id: `msg-${Date.now()}`,
          userId: mockUsers[Math.floor(Math.random() * mockUsers.length)].userId,
          username: mockUsers[Math.floor(Math.random() * mockUsers.length)].username,
          profilePicUrl: mockUsers[Math.floor(Math.random() * mockUsers.length)].profilePicUrl,
          content: [
            "Great play there! 🔥",
            "The referee is having a poor game...",
            "That was offside surely?",
            "Brilliant tactical switch by the manager",
            "This match is getting intense! ⚽",
            "What a save by the goalkeeper!",
            "Corner kick, this could be dangerous"
          ][Math.floor(Math.random() * 7)],
          timestamp: new Date().toISOString(),
          type: Math.random() > 0.7 ? 'insight' : 'message',
          matchId
        };
        
        setMessages(prev => [newMessage, ...prev]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [matchId]);

  const handleSendMessage = (content: string, type: 'message' | 'insight') => {
    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      userId: currentUser.userId,
      username: currentUser.username,
      profilePicUrl: currentUser.profilePicUrl,
      content,
      timestamp: new Date().toISOString(),
      type,
      matchId,
      isPremium: isPremium && type === 'insight'
    };

    setMessages(prev => [newMessage, ...prev]);

    // Show premium modal for non-premium users posting insights
    if (type === 'insight' && !isPremium) {
      setTimeout(() => setShowPremiumModal(true), 1000);
    }
  };

  const handlePremiumUpgrade = () => {
    setIsPremium(true);
  };

  if (!match) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Match not found</h2>
            <button
              onClick={onBack}
              className="text-primary hover:text-primary/80 transition-colors"
            >
              Go back to matches
            </button>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-surface border-b border-gray-200 sticky top-16 z-40">
          <div className="px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to matches</span>
              </button>
              
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>1.2k watching</span>
                </div>
                
                <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors">
                  <Share className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setShowPremiumModal(true)}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 rounded-lg text-sm font-medium hover:from-yellow-500 hover:to-yellow-600 transition-all"
                >
                  <Star className="w-4 h-4" />
                  <span>Premium</span>
                </button>
              </div>
            </div>
            
            <MatchCard match={match} showChatButton={false} />
          </div>
        </div>

        {/* Chat Messages */}
        <div className="p-4">
          <div className="space-y-4 mb-6">
            {messages.map((message, index) => (
              <MatchChatItem
                key={message.id}
                message={message}
                variant={message.type === 'insight' ? 'withInsightTag' : 'default'}
                onLike={() => console.log('Like message:', message.id)}
                onReply={() => console.log('Reply to message:', message.id)}
                onUserClick={() => console.log('View user:', message.userId)}
              />
            ))}
          </div>

          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 mb-4">
                <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No messages yet. Be the first to share your thoughts!</p>
              </div>
            </div>
          )}
        </div>

        {/* Chat Input */}
        <div className="sticky bottom-0">
          <ChatInput
            onSendMessage={handleSendMessage}
            placeholder={`Share your thoughts about ${match.teams[0]} vs ${match.teams[1]}...`}
          />
        </div>
      </div>

      {/* Premium Upgrade Modal */}
      <PremiumUpgradeModal
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
        onUpgrade={handlePremiumUpgrade}
      />
    </AppShell>
  );
};