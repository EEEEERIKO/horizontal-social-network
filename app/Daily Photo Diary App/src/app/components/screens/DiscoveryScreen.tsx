import React, { useState } from 'react';

interface Filmmaker {
  id: string;
  name: string;
  avatar: string;
  followers: string;
  verified: boolean;
}

interface Video {
  id: string;
  title: string;
  filmmaker: string;
  thumbnail: string;
  views: string;
  duration: string;
}

const CATEGORIES = [
  'All',
  'Cinematic',
  'Travel',
  'Documentary',
  'Portrait',
  'Commercial',
  'Music Video',
  'Wedding',
  'Nature',
];

const TRENDING_FILMMAKERS: Filmmaker[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    followers: '125K',
    verified: true,
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    followers: '89K',
    verified: true,
  },
  {
    id: '3',
    name: 'Yuki Tanaka',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
    followers: '156K',
    verified: true,
  },
  {
    id: '4',
    name: 'Emma Thompson',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    followers: '92K',
    verified: false,
  },
  {
    id: '5',
    name: 'David Kim',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    followers: '203K',
    verified: true,
  },
];

const FEATURED_VIDEOS: Video[] = [
  {
    id: '1',
    title: 'Tokyo Nights: A Neon Dream',
    filmmaker: 'Yuki Tanaka',
    thumbnail: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
    views: '2.4M',
    duration: '8:42',
  },
  {
    id: '2',
    title: 'Patagonia: Edge of the World',
    filmmaker: 'Marcus Rodriguez',
    thumbnail: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800',
    views: '1.8M',
    duration: '12:15',
  },
  {
    id: '3',
    title: 'The Art of Movement',
    filmmaker: 'Sarah Chen',
    thumbnail: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800',
    views: '3.1M',
    duration: '6:30',
  },
  {
    id: '4',
    title: 'Stories from the Arctic',
    filmmaker: 'Emma Thompson',
    thumbnail: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=800',
    views: '987K',
    duration: '15:22',
  },
];

const NEW_RELEASES: Video[] = [
  {
    id: '5',
    title: 'Urban Symphony',
    filmmaker: 'David Kim',
    thumbnail: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600',
    views: '245K',
    duration: '4:18',
  },
  {
    id: '6',
    title: 'Desert Mirage',
    filmmaker: 'Sarah Chen',
    thumbnail: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600',
    views: '512K',
    duration: '7:05',
  },
  {
    id: '7',
    title: 'Ocean Depths',
    filmmaker: 'Marcus Rodriguez',
    thumbnail: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600',
    views: '892K',
    duration: '10:33',
  },
  {
    id: '8',
    title: 'Mountain Majesty',
    filmmaker: 'Emma Thompson',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    views: '1.2M',
    duration: '9:45',
  },
  {
    id: '9',
    title: 'City Lights',
    filmmaker: 'Yuki Tanaka',
    thumbnail: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600',
    views: '678K',
    duration: '5:50',
  },
  {
    id: '10',
    title: 'Wildlife Chronicles',
    filmmaker: 'David Kim',
    thumbnail: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?w=600',
    views: '1.5M',
    duration: '11:20',
  },
];

export function DiscoveryScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Search Bar */}
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 p-6 shadow-2xl">
          <div className="relative">
            <input
              type="text"
              placeholder="Search filmmakers, videos, or categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400/50 focus:border-transparent backdrop-blur-sm"
            />
            <svg
              className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-white/50"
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

        {/* Category Chips */}
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 p-6 shadow-2xl">
          <h2 className="text-white text-xl font-semibold mb-4">Categories</h2>
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/50'
                    : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Trending Filmmakers */}
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 p-6 shadow-2xl">
          <h2 className="text-white text-2xl font-bold mb-6">Trending Filmmakers</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {TRENDING_FILMMAKERS.map((filmmaker) => (
              <div
                key={filmmaker.id}
                className="backdrop-blur-md bg-white/5 rounded-xl border border-white/20 p-4 hover:bg-white/10 transition-all cursor-pointer group"
              >
                <div className="relative mb-3">
                  <img
                    src={filmmaker.avatar}
                    alt={filmmaker.name}
                    className="w-20 h-20 rounded-full mx-auto object-cover ring-2 ring-white/20 group-hover:ring-purple-400/50 transition-all"
                  />
                  {filmmaker.verified && (
                    <div className="absolute bottom-0 right-1/2 translate-x-10 bg-purple-500 rounded-full p-1">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}
                </div>
                <h3 className="text-white font-semibold text-center text-sm mb-1">
                  {filmmaker.name}
                </h3>
                <p className="text-white/60 text-xs text-center">
                  {filmmaker.followers} followers
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured This Week */}
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 p-6 shadow-2xl">
          <h2 className="text-white text-2xl font-bold mb-6">Featured This Week</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_VIDEOS.map((video) => (
              <div
                key={video.id}
                className="backdrop-blur-md bg-white/5 rounded-xl border border-white/20 overflow-hidden hover:bg-white/10 transition-all cursor-pointer group"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-white ml-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-white font-semibold mb-1 line-clamp-2">
                    {video.title}
                  </h3>
                  <p className="text-white/60 text-sm mb-2">{video.filmmaker}</p>
                  <p className="text-white/50 text-xs">{video.views} views</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* New Releases */}
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 p-6 shadow-2xl">
          <h2 className="text-white text-2xl font-bold mb-6">New Releases</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {NEW_RELEASES.map((video) => (
              <div
                key={video.id}
                className="backdrop-blur-md bg-white/5 rounded-xl border border-white/20 overflow-hidden hover:bg-white/10 transition-all cursor-pointer group"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded text-[10px]">
                    {video.duration}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-white ml-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2">
                    {video.title}
                  </h3>
                  <p className="text-white/60 text-xs mb-1">{video.filmmaker}</p>
                  <p className="text-white/50 text-xs">{video.views}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
