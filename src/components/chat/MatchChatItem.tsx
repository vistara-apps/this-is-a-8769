import React from 'react';
import { ChatMessage } from '../../types';
import { UserAvatar } from '../ui/UserAvatar';
import { Heart, MessageCircle, Star } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface MatchChatItemProps {
  message: ChatMessage;
  variant?: 'default' | 'withInsightTag';
  onLike?: () => void;
  onReply?: () => void;
  onUserClick?: () => void;
}

export const MatchChatItem: React.FC<MatchChatItemProps> = ({
  message,
  variant = 'default',
  onLike,
  onReply,
  onUserClick
}) => {
  const getTypeStyles = () => {
    switch (message.type) {
      case 'insight':
        return 'border-l-4 border-l-accent bg-accent/5';
      case 'reaction':
        return 'border-l-4 border-l-yellow-400 bg-yellow-50';
      default:
        return 'border-l-4 border-l-gray-200 bg-white';
    }
  };

  const getTypeIcon = () => {
    if (message.type === 'insight') {
      return <Star className="w-4 h-4 text-accent" />;
    }
    return null;
  };

  return (
    <div className={`p-4 rounded-lg ${getTypeStyles()} hover:shadow-sm transition-shadow animate-fade-in`}>
      <div className="flex space-x-3">
        <UserAvatar
          user={{
            username: message.username,
            profilePicUrl: message.profilePicUrl,
            isPremium: message.isPremium
          }}
          size="default"
          onClick={onUserClick}
        />
        
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center space-x-2 mb-1">
            <button
              onClick={onUserClick}
              className="font-medium text-gray-900 hover:text-primary transition-colors"
            >
              {message.username}
            </button>
            
            {variant === 'withInsightTag' && message.type === 'insight' && (
              <div className="flex items-center space-x-1">
                {getTypeIcon()}
                <span className="text-xs font-medium text-accent">Insight</span>
              </div>
            )}
            
            {message.isPremium && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
                Premium
              </span>
            )}
            
            <span className="text-xs text-gray-500">
              {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
            </span>
          </div>

          {/* Content */}
          <div className="text-gray-900 mb-3 whitespace-pre-wrap">
            {message.content}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onLike}
              className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors"
            >
              <Heart className="w-4 h-4" />
              <span className="text-sm">Like</span>
            </button>
            
            <button
              onClick={onReply}
              className="flex items-center space-x-1 text-gray-500 hover:text-primary transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">Reply</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};