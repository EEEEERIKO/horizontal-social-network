import React, { useState } from 'react';
import { Search, TrendingUp, Clock, X } from 'lucide-react';
import { VideoCard } from '../VideoCard';
import { GlassCard } from '../GlassCard';

type SearchTab = 'videos' | 'creators' | 'tags';

interface Creator {
  id: string;
  name: string;
  avatar: string;
  subscribers: string;
  verified: boolean;
}

interface SearchScreenProps {
  onVideoClick?: (videoId: string) => void;
  onCreatorClick?: (creatorId: string) => void;
}

const TRENDING_SEARCHES = [
  'Cinematic Travel',
  'Urban Nightlife',
  'Aerial Drone',
  'Nature Documentary',
  'Sunset Timelapse',
  'City Streets',
];

const RECENT_SEARCHES_MOCK = [
  'Mountain landscape',
  'Street photography',
  'Ocean waves',
];

export const SearchScreen: React.FC<SearchScreenProps> = ({
  onVideoClick,
  onCreatorClick,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTab>('videos');
  const [hasSearched, setHasSearched] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>(RECENT_SEARCHES_MOCK);

  const mockVideos = [
    {
      id: '1',
      title: 'Sunset Over Mountain Range',
      creator: 'Nature Films',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      duration: '3:45',
      views: 125000,
    },
    {
      id: '2',
      title: 'City Night Lights Timelapse',
      creator: 'Urban Explorer',
      thumbnail: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800',
      duration: '2:30',
      views: 89000,
    },
    {
      id: '3',
      title: 'Ocean Waves in Slow Motion',
      creator: 'Coastal Films',
      thumbnail: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800',
      duration: '4:15',
      views: 210000,
    },
  ];

  const mockCreators: Creator[] = [
    {
      id: '1',
      name: 'Nature Films',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
      subscribers: '125K',
      verified: true,
    },
    {
      id: '2',
      name: 'Urban Explorer',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
      subscribers: '89K',
      verified: true,
    },
    {
      id: '3',
      name: 'Coastal Films',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      subscribers: '210K',
      verified: false,
    },
  ];

  const mockTags = [
    { tag: 'cinematic', count: '1.2M videos' },
    { tag: 'travel', count: '890K videos' },
    { tag: 'nature', count: '750K videos' },
    { tag: 'urban', count: '620K videos' },
    { tag: 'timelapse', count: '450K videos' },
    { tag: 'aerial', count: '380K videos' },
  ];

  const handleSearch = (query: string) => {
    if (query.trim()) {
      setHasSearched(true);
      if (!recentSearches.includes(query.trim())) {
        setRecentSearches([query.trim(), ...recentSearches.slice(0, 4)]);
      }
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  const handleTrendingClick = (trend: string) => {
    setSearchQuery(trend);
    handleSearch(trend);
  };

  const handleRecentSearchClick = (search: string) => {
    setSearchQuery(search);
    handleSearch(search);
  };

  const removeRecentSearch = (search: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setRecentSearches(recentSearches.filter(s => s !== search));
  };

  const hasResults = searchQuery.trim().length > 0 && hasSearched;
  const showEmptyState = !hasResults && !searchQuery;
  const showNoResults = hasResults && searchQuery.length > 2 && false; // Set to true to show no results state

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Search Input */}
        <div className="mb-8">
          <form onSubmit={handleSearchSubmit}>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <Search className="w-6 h-6 text-white/40" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search videos, creators, tags..."
                className="w-full pl-16 pr-6 py-5 text-lg bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-2xl transition-all"
              />
            </div>
          </form>
        </div>

        {/* Empty State - Recent & Trending */}
        {showEmptyState && (
          <div className="space-y-8">
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-white/60" />
                  <h2 className="text-xl font-semibold text-white">Recent Searches</h2>
                </div>
                <div className="space-y-2">
                  {recentSearches.map((search) => (
                    <GlassCard
                      key={search}
                      className="p-4 cursor-pointer group"
                      onClick={() => handleRecentSearchClick(search)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Clock className="w-4 h-4 text-white/40" />
                          <span className="text-white">{search}</span>
                        </div>
                        <button
                          onClick={(e) => removeRecentSearch(search, e)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white/10 rounded-full"
                        >
                          <X className="w-4 h-4 text-white/60" />
                        </button>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            )}

            {/* Trending Searches */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-white/60" />
                <h2 className="text-xl font-semibold text-white">Trending Searches</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {TRENDING_SEARCHES.map((trend) => (
                  <button
                    key={trend}
                    onClick={() => handleTrendingClick(trend)}
                    className="px-5 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white hover:bg-white/20 hover:border-white/30 transition-all shadow-lg"
                  >
                    {trend}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Search Results */}
        {hasResults && (
          <div>
            {/* Tab Filters */}
            <div className="flex gap-3 mb-6">
              {(['videos', 'creators', 'tags'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-full font-medium capitalize transition-all ${
                    activeTab === tab
                      ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30'
                      : 'bg-white/10 backdrop-blur-xl text-white/70 hover:bg-white/20 border border-white/20'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* No Results State */}
            {showNoResults && (
              <div className="text-center py-16">
                <GlassCard className="p-12 max-w-md mx-auto">
                  <Search className="w-16 h-16 text-white/40 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    No results found
                  </h3>
                  <p className="text-white/60 mb-6">
                    Try adjusting your search or browse trending topics
                  </p>
                  <div className="space-y-2 text-sm text-white/50 text-left">
                    <p>Suggestions:</p>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li>Check your spelling</li>
                      <li>Try more general keywords</li>
                      <li>Use different search terms</li>
                    </ul>
                  </div>
                </GlassCard>
              </div>
            )}

            {/* Videos Tab */}
            {activeTab === 'videos' && !showNoResults && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockVideos.map((video) => (
                  <VideoCard
                    key={video.id}
                    title={video.title}
                    creator={video.creator}
                    thumbnail={video.thumbnail}
                    duration={video.duration}
                    views={video.views}
                    onPlay={() => onVideoClick?.(video.id)}
                  />
                ))}
              </div>
            )}

            {/* Creators Tab */}
            {activeTab === 'creators' && !showNoResults && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockCreators.map((creator) => (
                  <GlassCard
                    key={creator.id}
                    className="p-6 cursor-pointer"
                    onClick={() => onCreatorClick?.(creator.id)}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-4">
                        <img
                          src={creator.avatar}
                          alt={creator.name}
                          className="w-24 h-24 rounded-full object-cover border-2 border-white/20"
                        />
                        {creator.verified && (
                          <div className="absolute bottom-0 right-0 w-7 h-7 bg-purple-500 rounded-full flex items-center justify-center border-2 border-white/20">
                            <svg
                              className="w-4 h-4 text-white"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {creator.name}
                      </h3>
                      <p className="text-sm text-white/60">
                        {creator.subscribers} subscribers
                      </p>
                      <button className="mt-4 px-6 py-2 bg-purple-500 text-white rounded-full font-medium hover:bg-purple-600 transition-all shadow-lg shadow-purple-500/30">
                        Subscribe
                      </button>
                    </div>
                  </GlassCard>
                ))}
              </div>
            )}

            {/* Tags Tab */}
            {activeTab === 'tags' && !showNoResults && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockTags.map(({ tag, count }) => (
                  <GlassCard
                    key={tag}
                    className="p-6 cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-1">
                          #{tag}
                        </h3>
                        <p className="text-sm text-white/60">{count}</p>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg
                          className="w-6 h-6 text-white/60"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
