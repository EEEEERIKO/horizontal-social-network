import React, { useState } from 'react';

interface UploadFlowProps {
  onComplete?: () => void;
}

type UploadStep = 'drop' | 'details' | 'metadata' | 'publish';

interface VideoDetails {
  file: File | null;
  title: string;
  description: string;
  tags: string[];
  thumbnail: number;
  privacy: 'public' | 'unlisted' | 'private';
}

const MOOD_TAGS = [
  'Cinematic',
  'Documentary',
  'Travel',
  'Urban',
  'Nature',
  'Aerial',
  'Timelapse',
  'Action',
  'Lifestyle',
  'Abstract',
];

const SUPPORTED_FORMATS = ['MP4', 'MOV', 'AVI', 'WebM'];

export function UploadFlow({ onComplete }: UploadFlowProps) {
  const [step, setStep] = useState<UploadStep>('drop');
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);

  const [videoDetails, setVideoDetails] = useState<VideoDetails>({
    file: null,
    title: '',
    description: '',
    tags: [],
    thumbnail: 0,
    privacy: 'public',
  });

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.type.startsWith('video/')) {
      setVideoDetails({ ...videoDetails, file });
      setStep('details');
    }
  };

  const toggleTag = (tag: string) => {
    setVideoDetails({
      ...videoDetails,
      tags: videoDetails.tags.includes(tag)
        ? videoDetails.tags.filter(t => t !== tag)
        : [...videoDetails.tags, tag],
    });
  };

  const handlePublish = async () => {
    setUploading(true);
    setProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setUploading(false);
            onComplete?.();
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const canProceedToMetadata = videoDetails.title.trim().length > 0;
  const canPublish = videoDetails.tags.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {(['drop', 'details', 'metadata', 'publish'] as const).map((s, idx) => (
              <React.Fragment key={s}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      step === s
                        ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/50'
                        : step > s || (s === 'drop' && step !== 'drop')
                        ? 'bg-purple-600/30 text-purple-300 backdrop-blur-sm'
                        : 'bg-white/10 text-white/50 backdrop-blur-sm'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <span className="text-xs text-white/70 mt-2 capitalize">{s}</span>
                </div>
                {idx < 3 && (
                  <div
                    className={`flex-1 h-1 mx-4 rounded-full transition-all ${
                      step > s || (s === 'drop' && step !== 'drop')
                        ? 'bg-purple-500/50'
                        : 'bg-white/10'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Step 1: Drop Zone */}
        {step === 'drop' && (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-12 shadow-2xl">
            <div
              className={`relative border-2 border-dashed rounded-xl p-16 transition-all ${
                dragActive
                  ? 'border-purple-400 bg-purple-500/10'
                  : 'border-white/30 bg-white/5'
              }`}
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                accept="video/*"
                onChange={handleFileInput}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />

              <div className="flex flex-col items-center justify-center text-center">
                <svg
                  className="w-20 h-20 text-purple-400 mb-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>

                <h2 className="text-2xl font-bold text-white mb-2">
                  Upload Horizontal Video (16:9)
                </h2>

                <p className="text-white/60 mb-6">
                  Drag and drop your video file here, or click to browse
                </p>

                <p className="text-sm text-white/40">
                  Supported formats: {SUPPORTED_FORMATS.join(', ')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Details Form */}
        {step === 'details' && (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6">Video Details</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={videoDetails.title}
                  onChange={e => setVideoDetails({ ...videoDetails, title: e.target.value })}
                  placeholder="Enter video title"
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Description
                </label>
                <textarea
                  value={videoDetails.description}
                  onChange={e => setVideoDetails({ ...videoDetails, description: e.target.value })}
                  placeholder="Describe your video"
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep('drop')}
                  className="px-6 py-3 bg-white/5 border border-white/20 rounded-lg text-white hover:bg-white/10 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep('metadata')}
                  disabled={!canProceedToMetadata}
                  className={`px-8 py-3 rounded-lg font-medium transition-all ${
                    canProceedToMetadata
                      ? 'bg-purple-500 text-white hover:bg-purple-600 shadow-lg shadow-purple-500/30'
                      : 'bg-white/5 text-white/30 cursor-not-allowed'
                  }`}
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Metadata (Tags, Thumbnail, Privacy) */}
        {step === 'metadata' && (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6">Video Metadata</h2>

            <div className="space-y-8">
              {/* Mood/Genre Tags */}
              <div>
                <label className="block text-sm font-medium text-white/80 mb-3">
                  Mood & Genre Tags *
                </label>
                <div className="flex flex-wrap gap-2">
                  {MOOD_TAGS.map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        videoDetails.tags.includes(tag)
                          ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30'
                          : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/20'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Thumbnail Selection */}
              <div>
                <label className="block text-sm font-medium text-white/80 mb-3">
                  Select Thumbnail
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {[0, 1, 2, 3].map(idx => (
                    <button
                      key={idx}
                      onClick={() => setVideoDetails({ ...videoDetails, thumbnail: idx })}
                      className={`aspect-video rounded-lg bg-white/5 border-2 transition-all ${
                        videoDetails.thumbnail === idx
                          ? 'border-purple-500 shadow-lg shadow-purple-500/30'
                          : 'border-white/20 hover:border-white/40'
                      }`}
                    >
                      <div className="w-full h-full flex items-center justify-center text-white/40 text-sm">
                        Frame {idx + 1}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Privacy Settings */}
              <div>
                <label className="block text-sm font-medium text-white/80 mb-3">
                  Privacy
                </label>
                <div className="space-y-2">
                  {(['public', 'unlisted', 'private'] as const).map(privacy => (
                    <button
                      key={privacy}
                      onClick={() => setVideoDetails({ ...videoDetails, privacy })}
                      className={`w-full px-4 py-3 rounded-lg text-left transition-all ${
                        videoDetails.privacy === privacy
                          ? 'bg-purple-500/20 border-2 border-purple-500 text-white'
                          : 'bg-white/5 border border-white/20 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      <div className="font-medium capitalize">{privacy}</div>
                      <div className="text-xs text-white/50 mt-1">
                        {privacy === 'public' && 'Anyone can watch your video'}
                        {privacy === 'unlisted' && 'Only people with the link can watch'}
                        {privacy === 'private' && 'Only you can watch this video'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep('details')}
                  className="px-6 py-3 bg-white/5 border border-white/20 rounded-lg text-white hover:bg-white/10 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep('publish')}
                  disabled={!canPublish}
                  className={`px-8 py-3 rounded-lg font-medium transition-all ${
                    canPublish
                      ? 'bg-purple-500 text-white hover:bg-purple-600 shadow-lg shadow-purple-500/30'
                      : 'bg-white/5 text-white/30 cursor-not-allowed'
                  }`}
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Publish */}
        {step === 'publish' && (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6">Ready to Publish</h2>

            <div className="space-y-6">
              {/* Summary */}
              <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                <div className="space-y-3">
                  <div>
                    <span className="text-white/60 text-sm">Title:</span>
                    <p className="text-white font-medium">{videoDetails.title}</p>
                  </div>
                  {videoDetails.description && (
                    <div>
                      <span className="text-white/60 text-sm">Description:</span>
                      <p className="text-white/80 text-sm">{videoDetails.description}</p>
                    </div>
                  )}
                  <div>
                    <span className="text-white/60 text-sm">Tags:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {videoDetails.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-white/60 text-sm">Privacy:</span>
                    <p className="text-white font-medium capitalize">{videoDetails.privacy}</p>
                  </div>
                </div>
              </div>

              {/* Upload Progress */}
              {uploading && (
                <div>
                  <div className="flex justify-between text-sm text-white/80 mb-2">
                    <span>Uploading...</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep('metadata')}
                  disabled={uploading}
                  className="px-6 py-3 bg-white/5 border border-white/20 rounded-lg text-white hover:bg-white/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Back
                </button>
                <button
                  onClick={handlePublish}
                  disabled={uploading}
                  className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {uploading ? 'Publishing...' : 'Publish Video'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
