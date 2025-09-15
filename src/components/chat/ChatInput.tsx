import React, { useState } from 'react';
import { Send, Star, Smile } from 'lucide-react';
import { PrimaryButton } from '../ui/PrimaryButton';

interface ChatInputProps {
  onSendMessage: (content: string, type: 'message' | 'insight') => void;
  placeholder?: string;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  placeholder = "Share your thoughts...",
  disabled = false
}) => {
  const [message, setMessage] = useState('');
  const [isInsight, setIsInsight] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim(), isInsight ? 'insight' : 'message');
      setMessage('');
      setIsInsight(false);
    }
  };

  return (
    <div className="bg-surface border-t border-gray-200 p-4">
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Message type toggle */}
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={() => setIsInsight(!isInsight)}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              isInsight
                ? 'bg-accent text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Star className="w-4 h-4" />
            <span>{isInsight ? 'Posting as Insight' : 'Mark as Insight'}</span>
          </button>
        </div>

        {/* Input area */}
        <div className="flex space-x-3">
          <div className="flex-1">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={placeholder}
              disabled={disabled}
              rows={2}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
          </div>
          
          <div className="flex flex-col justify-end space-y-2">
            <button
              type="button"
              className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Smile className="w-5 h-5" />
            </button>
            
            <PrimaryButton
              onClick={handleSubmit}
              disabled={disabled || !message.trim()}
              size="sm"
            >
              <Send className="w-4 h-4" />
            </PrimaryButton>
          </div>
        </div>

        {isInsight && (
          <div className="text-xs text-gray-600 bg-accent/10 p-2 rounded-md">
            💡 Insights are highlighted and help other fans learn from your observations!
          </div>
        )}
      </form>
    </div>
  );
};