import React from 'react';
import { User } from '../../types';

interface UserAvatarProps {
  user: Pick<User, 'username' | 'profilePicUrl' | 'isPremium'>;
  size?: 'small' | 'default' | 'large';
  showPremiumBadge?: boolean;
  onClick?: () => void;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({ 
  user, 
  size = 'default',
  showPremiumBadge = true,
  onClick 
}) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    default: 'w-10 h-10',
    large: 'w-16 h-16'
  };

  const badgeClasses = {
    small: 'w-3 h-3 -top-1 -right-1',
    default: 'w-3 h-3 -top-1 -right-1',
    large: 'w-4 h-4 -top-1 -right-1'
  };

  return (
    <div 
      className={`relative ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <img
        src={user.profilePicUrl}
        alt={user.username}
        className={`${sizeClasses[size]} rounded-full object-cover border-2 border-white shadow-sm hover:shadow-md transition-shadow`}
      />
      {user.isPremium && showPremiumBadge && (
        <div className={`absolute ${badgeClasses[size]} bg-yellow-400 border-2 border-white rounded-full flex items-center justify-center`}>
          <span className="text-xs text-yellow-900">⭐</span>
        </div>
      )}
    </div>
  );
};