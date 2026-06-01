import React from 'react';
import { Home, Compass, Upload, MessageCircle, User } from 'lucide-react';

export type NavTab = 'home' | 'discovery' | 'upload' | 'messages' | 'profile';

interface NavigationBarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

interface NavItem {
  id: NavTab;
  icon: React.ElementType;
  label: string;
}

const navItems: NavItem[] = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'discovery', icon: Compass, label: 'Discovery' },
  { id: 'upload', icon: Upload, label: 'Upload' },
  { id: 'messages', icon: MessageCircle, label: 'Messages' },
  { id: 'profile', icon: User, label: 'Profile' },
];

export const NavigationBar: React.FC<NavigationBarProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md">
      <div className="relative">
        {/* Liquid glass background */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/20 to-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl" />

        {/* Navigation items */}
        <div className="relative flex items-center justify-around px-6 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className="relative flex flex-col items-center gap-1 transition-all duration-300"
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
              >
                {/* Active indicator glow */}
                {isActive && (
                  <div className="absolute -inset-3 bg-orange-500/20 rounded-2xl blur-xl animate-pulse" />
                )}

                {/* Icon container */}
                <div
                  className={`relative p-2 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-lg shadow-orange-500/50 scale-110'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon
                    size={20}
                    strokeWidth={2}
                    className="transition-transform duration-300"
                  />
                </div>

                {/* Label */}
                <span
                  className={`text-xs font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-orange-400 opacity-100'
                      : 'text-white/50 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
