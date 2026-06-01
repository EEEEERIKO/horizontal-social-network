import React, { useState } from 'react';

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
}

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  isOnline: boolean;
  role: string;
}

const mockConversations: Conversation[] = [
  {
    id: '1',
    name: 'Sofia Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    lastMessage: 'The cinematography samples look amazing! When can we schedule a call?',
    timestamp: '2m ago',
    unreadCount: 3,
    isOnline: true,
    role: 'Director'
  },
  {
    id: '2',
    name: 'Marcus Williams',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    lastMessage: 'Thanks for the quick response. I\'ll send over the script today.',
    timestamp: '1h ago',
    unreadCount: 1,
    isOnline: true,
    role: 'Producer'
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    lastMessage: 'Your portfolio is exactly what we\'re looking for on this project.',
    timestamp: '3h ago',
    unreadCount: 0,
    isOnline: false,
    role: 'Cinematographer'
  },
  {
    id: '4',
    name: 'James Park',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    lastMessage: 'Would you be available for a shoot in Vancouver next month?',
    timestamp: '5h ago',
    unreadCount: 2,
    isOnline: true,
    role: 'Director'
  },
  {
    id: '5',
    name: 'Amara Okafor',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
    lastMessage: 'Let\'s finalize the equipment list for the documentary.',
    timestamp: '1d ago',
    unreadCount: 0,
    isOnline: false,
    role: 'Producer'
  },
  {
    id: '6',
    name: 'David Foster',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
    lastMessage: 'Great working with you on the last project. Have another one coming up.',
    timestamp: '2d ago',
    unreadCount: 0,
    isOnline: false,
    role: 'Director'
  }
];

export const MessagesScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);

  const filteredConversations = mockConversations.filter(conversation =>
    conversation.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTimestamp = (timestamp: string) => {
    return timestamp;
  };

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="mb-6 backdrop-blur-md bg-white/10 rounded-2xl p-6 border border-white/20 shadow-lg">
        <h1 className="text-3xl font-bold text-white">Messages</h1>
        <p className="text-white/70 mt-1">Direct conversations with filmmakers</p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-4 backdrop-blur-md bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all"
          />
          <svg
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Conversations List */}
      <div className="space-y-3">
        {filteredConversations.map((conversation) => (
          <div
            key={conversation.id}
            onClick={() => setSelectedConversation(conversation.id)}
            className="backdrop-blur-md bg-white/10 rounded-xl p-5 border border-white/20 shadow-lg hover:bg-white/15 transition-all cursor-pointer group"
          >
            <div className="flex items-start gap-4">
              {/* Avatar with Online Status */}
              <div className="relative flex-shrink-0">
                <img
                  src={conversation.avatar}
                  alt={conversation.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-white/20"
                />
                {conversation.isOnline && (
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900"></div>
                )}
              </div>

              {/* Conversation Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div>
                    <h3 className="text-white font-semibold text-lg group-hover:text-orange-400 transition-colors">
                      {conversation.name}
                    </h3>
                    <p className="text-white/60 text-sm">{conversation.role}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-white/50 text-sm">
                      {formatTimestamp(conversation.timestamp)}
                    </span>
                    {conversation.unreadCount > 0 && (
                      <div className="bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full min-w-[24px] text-center">
                        {conversation.unreadCount}
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-white/70 text-sm line-clamp-2">
                  {conversation.lastMessage}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredConversations.length === 0 && (
        <div className="text-center py-16 backdrop-blur-md bg-white/10 rounded-xl border border-white/20">
          <svg
            className="w-16 h-16 text-white/30 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <p className="text-white/70">No conversations found</p>
          <p className="text-white/50 text-sm mt-1">Try a different search term</p>
        </div>
      )}
    </div>
  );
};
