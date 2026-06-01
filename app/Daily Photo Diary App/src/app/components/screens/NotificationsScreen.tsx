import React, { useState } from 'react';

interface Notification {
  id: string;
  type: 'follower' | 'like' | 'comment' | 'mention';
  avatar: string;
  username: string;
  text: string;
  timeAgo: string;
  unread: boolean;
  videoThumbnail?: string;
}

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    type: 'follower',
    avatar: 'https://i.pravatar.cc/150?img=1',
    username: 'alex_creates',
    text: 'started following you',
    timeAgo: '2m ago',
    unread: true,
  },
  {
    id: '2',
    type: 'like',
    avatar: 'https://i.pravatar.cc/150?img=2',
    username: 'sarah.films',
    text: 'liked your video "Sunset Timelapse"',
    timeAgo: '15m ago',
    unread: true,
    videoThumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=112&fit=crop',
  },
  {
    id: '3',
    type: 'comment',
    avatar: 'https://i.pravatar.cc/150?img=3',
    username: 'mike_visual',
    text: 'commented: "Amazing cinematography!"',
    timeAgo: '1h ago',
    unread: true,
    videoThumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=112&fit=crop',
  },
  {
    id: '4',
    type: 'mention',
    avatar: 'https://i.pravatar.cc/150?img=4',
    username: 'emma_studio',
    text: 'mentioned you in a comment',
    timeAgo: '2h ago',
    unread: false,
  },
  {
    id: '5',
    type: 'like',
    avatar: 'https://i.pravatar.cc/150?img=5',
    username: 'chris_travel',
    text: 'liked your video "City Nights"',
    timeAgo: '3h ago',
    unread: false,
    videoThumbnail: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=200&h=112&fit=crop',
  },
  {
    id: '6',
    type: 'follower',
    avatar: 'https://i.pravatar.cc/150?img=6',
    username: 'lisa_productions',
    text: 'started following you',
    timeAgo: '5h ago',
    unread: false,
  },
  {
    id: '7',
    type: 'comment',
    avatar: 'https://i.pravatar.cc/150?img=7',
    username: 'david.lens',
    text: 'commented: "What camera did you use?"',
    timeAgo: '8h ago',
    unread: false,
    videoThumbnail: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=200&h=112&fit=crop',
  },
  {
    id: '8',
    type: 'like',
    avatar: 'https://i.pravatar.cc/150?img=8',
    username: 'anna_creative',
    text: 'liked your video "Mountain Drone"',
    timeAgo: '1d ago',
    unread: false,
    videoThumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=112&fit=crop',
  },
  {
    id: '9',
    type: 'mention',
    avatar: 'https://i.pravatar.cc/150?img=9',
    username: 'tom_filmmaker',
    text: 'mentioned you in a comment',
    timeAgo: '1d ago',
    unread: false,
  },
  {
    id: '10',
    type: 'comment',
    avatar: 'https://i.pravatar.cc/150?img=10',
    username: 'kate.vision',
    text: 'commented: "Incredible work!"',
    timeAgo: '2d ago',
    unread: false,
    videoThumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=112&fit=crop',
  },
];

const getNotificationIcon = (type: Notification['type']) => {
  switch (type) {
    case 'follower':
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      );
    case 'like':
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );
    case 'comment':
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
        </svg>
      );
    case 'mention':
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10h5v-2h-5c-4.34 0-8-3.66-8-8s3.66-8 8-8 8 3.66 8 8v1.43c0 .79-.71 1.57-1.5 1.57s-1.5-.78-1.5-1.57V12c0-2.76-2.24-5-5-5s-5 2.24-5 5 2.24 5 5 5c1.38 0 2.64-.56 3.54-1.47.65.89 1.77 1.47 2.96 1.47 1.97 0 3.5-1.6 3.5-3.57V12c0-5.52-4.48-10-10-10zm0 13c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
        </svg>
      );
  }
};

const getNotificationColor = (type: Notification['type']) => {
  switch (type) {
    case 'follower':
      return 'text-blue-400';
    case 'like':
      return 'text-pink-400';
    case 'comment':
      return 'text-green-400';
    case 'mention':
      return 'text-orange-400';
  }
};

export function NotificationsScreen() {
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-3xl mx-auto">
        {/* Glass Header */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 shadow-2xl mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-white/60 text-sm mt-1">
                  {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                </p>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="px-4 py-2 bg-purple-500/20 border border-purple-400/30 rounded-lg text-purple-300 text-sm font-medium hover:bg-purple-500/30 transition-all"
              >
                Mark all as read
              </button>
            )}
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map(notification => (
            <div
              key={notification.id}
              className={`bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-4 shadow-lg transition-all hover:bg-white/15 hover:border-white/30 ${
                notification.unread ? 'bg-white/12' : ''
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="flex-shrink-0 relative">
                  <img
                    src={notification.avatar}
                    alt={notification.username}
                    className="w-12 h-12 rounded-full border-2 border-white/20"
                  />
                  <div
                    className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center ${
                      notification.unread ? 'bg-purple-600' : 'bg-white/20'
                    } border-2 border-slate-900`}
                  >
                    <div className={getNotificationColor(notification.type)}>
                      {getNotificationIcon(notification.type)}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="text-white text-sm">
                        <span className="font-semibold">{notification.username}</span>{' '}
                        <span className="text-white/80">{notification.text}</span>
                      </p>
                      <p className="text-white/40 text-xs mt-1">{notification.timeAgo}</p>
                    </div>

                    {/* Unread Indicator */}
                    {notification.unread && (
                      <div className="flex-shrink-0">
                        <div className="w-2 h-2 bg-orange-500 rounded-full shadow-lg shadow-orange-500/50" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Video Thumbnail (if applicable) */}
                {notification.videoThumbnail && (
                  <div className="flex-shrink-0">
                    <img
                      src={notification.videoThumbnail}
                      alt="Video thumbnail"
                      className="w-20 h-11 rounded-lg object-cover border border-white/20"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (if needed) */}
        {notifications.length === 0 && (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-12 shadow-2xl text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-white/5 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-white/40"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No notifications</h3>
            <p className="text-white/60">You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
}
