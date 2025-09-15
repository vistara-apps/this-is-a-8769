import React, { useState } from 'react';
import { X, Star, Zap, Eye, MessageSquare } from 'lucide-react';
import { PrimaryButton } from '../ui/PrimaryButton';
import { usePaymentContext } from '../../hooks/usePaymentContext';

interface PremiumUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade?: () => void;
}

export const PremiumUpgradeModal: React.FC<PremiumUpgradeModalProps> = ({
  isOpen,
  onClose,
  onUpgrade
}) => {
  const [isUpgrading, setIsUpgrading] = useState(false);
  const { createSession } = usePaymentContext();

  if (!isOpen) return null;

  const handleUpgrade = async () => {
    try {
      setIsUpgrading(true);
      await createSession("$0.01"); // Premium upgrade fee
      onUpgrade?.();
      onClose();
    } catch (error) {
      console.error('Upgrade failed:', error);
    } finally {
      setIsUpgrading(false);
    }
  };

  const features = [
    {
      icon: <Zap className="w-5 h-5" />,
      title: 'Priority Posting',
      description: 'Your insights appear first in match chats'
    },
    {
      icon: <Eye className="w-5 h-5" />,
      title: 'Advanced Analytics',
      description: 'Access detailed match statistics and predictions'
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      title: 'Premium Discussions',
      description: 'Join exclusive expert-only discussion rooms'
    },
    {
      icon: <Star className="w-5 h-5" />,
      title: 'Verified Badge',
      description: 'Stand out with a premium verification badge'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-screen overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-yellow-900" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Go Premium</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="text-center mb-6">
            <div className="text-3xl font-bold text-gray-900 mb-2">$0.01</div>
            <div className="text-sm text-gray-600">One-time upgrade fee</div>
          </div>

          {/* Features */}
          <div className="space-y-4 mb-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <PrimaryButton
              onClick={handleUpgrade}
              loading={isUpgrading}
              variant="premium"
              className="w-full"
            >
              Upgrade to Premium
            </PrimaryButton>
            
            <button
              onClick={onClose}
              className="w-full px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Maybe later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};