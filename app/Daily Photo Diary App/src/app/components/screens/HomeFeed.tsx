import React from 'react';

interface Video {
  id: string;
  title: string;
  filmmaker: string;
  avatar: string;
  thumbnail: string;
  views: string;
  likes: string;
  duration: string;
  verified: boolean;
}

const FEATURED_VIDEOS: Video[] = [
  {
    id: '1',
    title: 'Northern Lights: A Celestial Journey',
    filmmaker: 'Emma Larsson',
    avatar: 'https://i.pravatar.cc/150?img=1',
    thumbnail: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1200&h=675&fit=crop',
    views: '4.2M',
    likes: '342K',
    duration: '12:45',
    verified: true,
  },
  {
    id: '2',
    title: 'Tokyo After Dark: Neon Dreams',
    filmmaker: 'Kenji Nakamura',
    avatar: 'https://i.pravatar.cc/150?img=2',
    thumbnail: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&h=675&fit=crop',
    views: '3.8M',
    likes: '298K',
    duration: '8:32',
    verified: true,
  },
  {
    id: '3',
    title: 'Patagonia: Edge of the World',
    filmmaker: 'Carlos Rodriguez',
    avatar: 'https://i.pravatar.cc/150?img=3',
    thumbnail: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&h=675&fit=crop',
    views: '5.1M',
    likes: '412K',
    duration: '15:20',
    verified: true,
  },
];

const TRENDING_VIDEOS: Video[] = [
  {
    id: '4',
    title: 'Urban Symphony: City in Motion',
    filmmaker: 'Lisa Chen',
    avatar: 'https://i.pravatar.cc/150?img=4',
    thumbnail: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=450&fit=crop',
    views: '1.9M',
    likes: '156K',
    duration: '6:18',
    verified: false,
  },
  {
    id: '5',
    title: 'Ocean Depths: Underwater Ballet',
    filmmaker: 'Marcus Johnson',
    avatar: 'https://i.pravatar.cc/150?img=5',
    thumbnail: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=450&fit=crop',
    views: '2.3M',
    likes: '189K',
    duration: '10:42',
    verified: true,
  },
  {
    id: '6',
    title: 'Desert Mirage: Golden Hour',
    filmmaker: 'Aisha Patel',
    avatar: 'https://i.pravatar.cc/150?img=6',
    thumbnail: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&h=450&fit=crop',
    views: '1.6M',
    likes: '132K',
    duration: '7:55',
    verified: false,
  },
  {
    id: '7',
    title: 'Mountain Majesty: Alpine Chronicles',
    filmmaker: 'David Kim',
    avatar: 'https://i.pravatar.cc/150?img=7',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop',
    views: '2.7M',
    likes: '221K',
    duration: '11:30',
    verified: true,
  },
  {
    id: '8',
    title: 'Wildlife Chronicles: Safari Moments',
    filmmaker: 'Sarah Williams',
    avatar: 'https://i.pravatar.cc/150?img=8',
    thumbnail: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?w=800&h=450&fit=crop',
    views: '3.2M',
    likes: '267K',
    duration: '14:15',
    verified: true,
  },
];

const VideoCard: React.FC<{ video: Video; featured?: boolean }> = ({ video, featured = false }) => {
  return (
    <div className="group cursor-pointer">
      <div className={`relative overflow-hidden rounded-xl ${featured ? 'aspect-video' : 'aspect-video'} bg-white/5 backdrop-blur-sm border border-white/10`}>
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Duration Badge */}
        <div className="absolute bottom-3 right-3 bg-black/90 backdrop-blur-sm px-2 py-1 rounded text-white text-xs font-medium">
          {video.duration}
        </div>

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-16 h-16 bg-orange-500/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl shadow-orange-500/50 transform group-hover:scale-110 transition-transform">
            <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Video Info */}
      <div className="mt-4 flex gap-3">
        <img
          src={video.avatar}
          alt={video.filmmaker}
          className="w-10 h-10 rounded-full border-2 border-white/20 flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold line-clamp-2 group-hover:text-orange-400 transition-colors">
            {video.title}
          </h3>
          <div className="flex items-center gap-1.5 mt-1">
            <p className="text-white/60 text-sm">{video.filmmaker}</p>
            {video.verified && (
              <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          <p className="text-white/40 text-sm mt-0.5">{video.views} views • {video.likes} likes</p>
        </div>
      </div>
    </div>
  );
};

export const HomeFeed: React.FC = () => {
  return (
    <div className="min-h-screen p-6 pb-32">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Hero Featured Section */}
        <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 via-white/5 to-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-white">Featured This Week</h2>
              <p className="text-white/60 mt-1">Handpicked cinematic excellence</p>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_VIDEOS.map(video => (
              <VideoCard key={video.id} video={video} featured />
            ))}
          </div>
        </div>

        {/* Trending Now Section */}
        <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 via-white/5 to-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Trending Now</h2>
              <p className="text-white/60 text-sm">Most watched this week</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRENDING_VIDEOS.map(video => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>

        {/* Categories Quick Access */}
        <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 via-white/5 to-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">Explore Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {['Cinematic', 'Travel', 'Documentary', 'Aerial', 'Nature'].map(category => (
              <button
                key={category}
                className="group relative overflow-hidden rounded-xl aspect-square bg-gradient-to-br from-white/10 to-white/5 border border-white/20 hover:border-orange-500/50 transition-all hover:shadow-lg hover:shadow-orange-500/20"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/10 group-hover:to-orange-500/20 transition-all" />
                <div className="relative h-full flex flex-col items-center justify-center p-4">
                  <div className="w-12 h-12 mb-3 rounded-full bg-white/10 group-hover:bg-orange-500/20 flex items-center justify-center transition-all">
                    <svg className="w-6 h-6 text-white/70 group-hover:text-orange-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                    </svg>
                  </div>
                  <span className="text-white font-medium text-sm group-hover:text-orange-400 transition-colors">
                    {category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
