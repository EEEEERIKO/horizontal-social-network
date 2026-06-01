import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { Play } from 'lucide-react';

interface VideoCardProps {
  title: string;
  creator: string;
  thumbnail: string;
  duration: string;
  views: string | number;
  onPlay?: () => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({
  title,
  creator,
  thumbnail,
  duration,
  views,
  onPlay,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const formatViews = (viewCount: string | number): string => {
    const num = typeof viewCount === 'string' ? parseInt(viewCount, 10) : viewCount;
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  return (
    <GlassCard
      className="overflow-hidden group"
      onClick={onPlay}
    >
      {/* 16:9 Thumbnail Container */}
      <div
        className="relative w-full aspect-video overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Thumbnail Image */}
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 backdrop-blur-sm rounded text-xs font-semibold text-white">
          {duration}
        </div>

        {/* Glass Overlay with Play Button */}
        <div
          className={`
            absolute inset-0
            backdrop-blur-md bg-black/40
            flex items-center justify-center
            transition-all duration-300
            ${isHovered ? 'opacity-100' : 'opacity-0'}
          `}
        >
          <div
            className={`
              w-20 h-20 rounded-full
              bg-white/20 backdrop-blur-xl
              border-2 border-white/40
              flex items-center justify-center
              transition-all duration-300
              ${isHovered ? 'scale-100' : 'scale-75'}
            `}
          >
            <Play
              className="w-10 h-10 text-white fill-white ml-1"
              strokeWidth={1.5}
            />
          </div>
        </div>
      </div>

      {/* Video Info */}
      <div className="p-4 space-y-2">
        {/* Title */}
        <h3 className="text-white font-semibold text-base line-clamp-2 leading-tight">
          {title}
        </h3>

        {/* Metadata */}
        <div className="flex items-center gap-2 text-sm text-white/70">
          <span className="font-medium">{creator}</span>
          <span className="w-1 h-1 rounded-full bg-white/50" />
          <span>{formatViews(views)} views</span>
        </div>
      </div>
    </GlassCard>
  );
};
