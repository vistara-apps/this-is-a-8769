import React, { useState } from 'react';
import { AppShell } from '../components/ui/AppShell';
import { MatchCard } from '../components/matches/MatchCard';
import { InsightCard } from '../components/insights/InsightCard';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { Flame, TrendingUp, Clock, Filter } from 'lucide-react';
import { mockMatches, mockPosts, mockUsers } from '../data/mockData';

interface HomePageProps {
  onMatchSelect?: (matchId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onMatchSelect }) => {
  const [activeTab, setActiveTab] = useState<'live' | 'insights' | 'upcoming'>('live');
  const [showSidebar, setShowSidebar] = useState(false);

  const liveMatches = mockMatches.filter(m => m.status === 'live');
  const upcomingMatches = mockMatches.filter(m => m.status === 'upcoming');
  const recentInsights = mockPosts.slice(0, 5);

  const tabs = [
    { id: 'live', label: 'Live Matches', icon: <Flame className="w-4 h-4" />, count: liveMatches.length },
    { id: 'insights', label: 'Top Insights', icon: <TrendingUp className="w-4 h-4" />, count: recentInsights.length },
    { id: 'upcoming', label: 'Upcoming', icon: <Clock className="w-4 h-4" />, count: upcomingMatches.length }
  ] as const;

  return (
    <AppShell 
      showSidebar={showSidebar}
      onMenuClick={() => setShowSidebar(!showSidebar)}
    >
      <div className="max-w-6xl mx-auto p-4 sm:p-6">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Welcome to Kickback Collective
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            Your real-time football chat and insights hub. Connect with fans worldwide, 
            share your analysis, and never miss a moment of the action.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <PrimaryButton size="lg">
              Join Live Chat
            </PrimaryButton>
            <PrimaryButton variant="secondary" size="lg">
              Browse Discussions
            </PrimaryButton>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-surface rounded-lg p-4 text-center shadow-card">
            <div className="text-2xl font-bold text-primary mb-1">1.2k</div>
            <div className="text-sm text-gray-600">Active Users</div>
          </div>
          <div className="bg-surface rounded-lg p-4 text-center shadow-card">
            <div className="text-2xl font-bold text-primary mb-1">3</div>
            <div className="text-sm text-gray-600">Live Matches</div>
          </div>
          <div className="bg-surface rounded-lg p-4 text-center shadow-card">
            <div className="text-2xl font-bold text-primary mb-1">45</div>
            <div className="text-sm text-gray-600">Insights Today</div>
          </div>
          <div className="bg-surface rounded-lg p-4 text-center shadow-card">
            <div className="text-2xl font-bold text-primary mb-1">12</div>
            <div className="text-sm text-gray-600">Leagues</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter</span>
            </button>
            
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
              <option>All Leagues</option>
              <option>Premier League</option>
              <option>La Liga</option>
              <option>Bundesliga</option>
              <option>Serie A</option>
            </select>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === 'live' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Live Matches</h2>
              {liveMatches.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {liveMatches.map((match) => (
                    <MatchCard
                      key={match.matchId}
                      match={match}
                      onClick={() => onMatchSelect?.(match.matchId)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-surface rounded-lg">
                  <Flame className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500">No live matches at the moment</p>
                  <p className="text-sm text-gray-400 mt-1">Check back soon for live action!</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'insights' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Top Insights</h2>
              <div className="space-y-6">
                {recentInsights.map((post) => {
                  const author = mockUsers.find(u => u.userId === post.userId)!;
                  return (
                    <InsightCard
                      key={post.postId}
                      post={post}
                      author={author}
                      onLike={() => console.log('Like post:', post.postId)}
                      onReply={() => console.log('Reply to post:', post.postId)}
                      onShare={() => console.log('Share post:', post.postId)}
                      onUserClick={() => console.log('View user:', post.userId)}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'upcoming' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Matches</h2>
              {upcomingMatches.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {upcomingMatches.map((match) => (
                    <MatchCard
                      key={match.matchId}
                      match={match}
                      onClick={() => onMatchSelect?.(match.matchId)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-surface rounded-lg">
                  <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500">No upcoming matches scheduled</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
};