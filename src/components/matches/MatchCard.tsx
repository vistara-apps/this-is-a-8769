import React from 'react';
import { Match } from '../../types';
import { Clock, Users, Trophy } from 'lucide-react';
import { format, isToday, isTomorrow } from 'date-fns';

interface MatchCardProps {
  match: Match;
  onClick?: () => void;
  showChatButton?: boolean;
}

export const MatchCard: React.FC<MatchCardProps> = ({ 
  match, 
  onClick,
  showChatButton = true 
}) => {
  const getStatusBadge = () => {
    switch (match.status) {
      case 'live':
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <span className="w-2 h-2 bg-red-600 rounded-full mr-1 animate-pulse"></span>
            LIVE
          </span>
        );
      case 'upcoming':
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <Clock className="w-3 h-3 mr-1" />
            UPCOMING
          </span>
        );
      case 'finished':
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            <Trophy className="w-3 h-3 mr-1" />
            FINISHED
          </span>
        );
    }
  };

  const getTimeDisplay = () => {
    const matchDate = new Date(match.startTime);
    
    if (isToday(matchDate)) {
      return `Today ${format(matchDate, 'HH:mm')}`;
    } else if (isTomorrow(matchDate)) {
      return `Tomorrow ${format(matchDate, 'HH:mm')}`;
    } else {
      return format(matchDate, 'MMM dd, HH:mm');
    }
  };

  return (
    <div className="bg-surface rounded-lg shadow-card border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-4 sm:p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="text-sm text-gray-600">{match.league}</div>
          {getStatusBadge()}
        </div>

        {/* Teams and Score */}
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">
                  {match.teams[0].substring(0, 2).toUpperCase()}
                </span>
              </div>
              <span className="font-medium text-gray-900">{match.teams[0]}</span>
            </div>
            {match.score && (
              <span className="text-2xl font-bold text-gray-900">{match.score[0]}</span>
            )}
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">
                  {match.teams[1].substring(0, 2).toUpperCase()}
                </span>
              </div>
              <span className="font-medium text-gray-900">{match.teams[1]}</span>
            </div>
            {match.score && (
              <span className="text-2xl font-bold text-gray-900">{match.score[1]}</span>
            )}
          </div>
        </div>

        {/* Time and Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
          <div className="text-sm text-gray-600">
            {getTimeDisplay()}
          </div>
          
          {showChatButton && (
            <button
              onClick={onClick}
              className="inline-flex items-center px-4 py-2 bg-primary text-white text-sm font-medium rounded-md hover:bg-primary/90 transition-colors"
            >
              <Users className="w-4 h-4 mr-2" />
              Join Chat
            </button>
          )}
        </div>
      </div>
    </div>
  );
};