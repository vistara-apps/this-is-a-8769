import React from 'react';
import { Post, User } from '../../types';
import { UserAvatar } from '../ui/UserAvatar';
import { Heart, MessageCircle, Share, TrendingUp } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface InsightCardProps {
  post: Post;
  author: User;
  onLike?: () => void;
  onReply?: () => void;
  onShare?: () => void;
  onUserClick?: () => void;
}

export const InsightCard: React.FC<InsightCardProps> = ({
  post,
  author,
  onLike,
  onReply,
  onShare,
  onUserClick
}) => {
  const getTypeStyles = () => {
    switch (post.type) {
      case 'insight':
        return {
          badge: 'bg-accent text-white',
          icon: <TrendingUp className="w-3 h-3" />,
          label: 'Insight'
        };
      case 'analysis':
        return {
          badge: 'bg-blue-500 text-white',
          icon: <TrendingUp className="w-3 h-3" />,
          label: 'Analysis'
        };
      case 'question':
        return {
          badge: 'bg-purple-500 text-white',
          icon: <MessageCircle className="w-3 h-3" />,
          label: 'Question'
        };
      default:
        return {
          badge: 'bg-gray-500 text-white',
          icon: <MessageCircle className="w-3 h-3" />,
          label: 'Discussion'
        };
    }
  };

  const typeInfo = getTypeStyles();

  return (
    <div className="bg-surface rounded-lg shadow-card border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-150 animate-slide-up">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <UserAvatar
              user={author}
              onClick={onUserClick}
            />
            <div>
              <button
                onClick={onUserClick}
                className="font-medium text-gray-900 hover:text-primary transition-colors"
              >
                {author.username}
              </button>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-sm text-gray-500">
                  {formatDistanceToNow(new Date(post.timestamp), { addSuffix: true })}
                </span>
                {author.teamAffiliations.length > 0 && (
                  <span className="text-xs text-gray-400">
                    • {author.teamAffiliations[0]}
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${typeInfo.badge}`}>
            {typeInfo.icon}
            <span className="ml-1">{typeInfo.label}</span>
          </div>
        </div>

        {/* Content */}
        <div className="text-gray-900 mb-4 leading-relaxed">
          {post.content}
        </div>

        {/* Premium indicator */}
        {post.isPremium && (
          <div className="mb-4 p-3 bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-md">
            <div className="flex items-center space-x-2">
              <span className="text-yellow-600">⭐</span>
              <span className="text-sm font-medium text-yellow-800">Premium Insight</span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <button
              onClick={onLike}
              className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors"
            >
              <Heart className="w-5 h-5" />
              <span className="text-sm font-medium">{post.likes}</span>
            </button>
            
            <button
              onClick={onReply}
              className="flex items-center space-x-2 text-gray-500 hover:text-primary transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-medium">{post.replies}</span>
            </button>
            
            <button
              onClick={onShare}
              className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors"
            >
              <Share className="w-5 h-5" />
              <span className="text-sm font-medium">Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};