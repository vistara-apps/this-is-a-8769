import React from 'react';
import { Menu, Search, Bell, User } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

interface AppShellProps {
  children: React.ReactNode;
  onMenuClick?: () => void;
  showSidebar?: boolean;
}

export const AppShell: React.FC<AppShellProps> = ({ 
  children, 
  onMenuClick,
  showSidebar = false 
}) => {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left side */}
            <div className="flex items-center space-x-4">
              <button
                onClick={onMenuClick}
                className="p-2 rounded-md hover:bg-gray-100 lg:hidden"
              >
                <Menu className="w-6 h-6" />
              </button>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">KC</span>
                </div>
                <h1 className="text-xl font-semibold text-gray-900 hidden sm:block">
                  Kickback Collective
                </h1>
              </div>
            </div>

            {/* Center - Search (hidden on mobile) */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search matches, users, or discussions..."
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md bg-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-3">
              {/* Search icon for mobile */}
              <button className="p-2 rounded-md hover:bg-gray-100 md:hidden">
                <Search className="w-6 h-6 text-gray-600" />
              </button>
              
              {/* Notifications */}
              <button className="p-2 rounded-md hover:bg-gray-100 relative">
                <Bell className="w-6 h-6 text-gray-600" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>

              {/* Wallet Connection */}
              <div className="hidden sm:block">
                <ConnectButton />
              </div>

              {/* Profile (mobile fallback) */}
              <button className="p-2 rounded-md hover:bg-gray-100 sm:hidden">
                <User className="w-6 h-6 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content area */}
      <div className="flex">
        {/* Sidebar */}
        {showSidebar && (
          <aside className="w-64 bg-surface shadow-sm border-r border-gray-200 min-h-screen sticky top-16">
            <nav className="p-4">
              <div className="space-y-2">
                <a href="#" className="flex items-center px-3 py-2 text-sm font-medium text-primary bg-primary/10 rounded-md">
                  Live Matches
                </a>
                <a href="#" className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  My Feed
                </a>
                <a href="#" className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  Discussions
                </a>
                <a href="#" className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  Following
                </a>
                <a href="#" className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  Premium Features
                </a>
              </div>
            </nav>
          </aside>
        )}

        {/* Main content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};