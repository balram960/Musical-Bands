import { Play, Pause, SkipBack, SkipForward, Volume2, Heart } from 'lucide-react';
import { useState } from 'react';
import type { Track } from '../lib/types';

interface MusicPlayerProps {
  track: Track | null;
}

export default function MusicPlayer({ track }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!track) {
    return (
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-6 rounded-2xl shadow-2xl">
        <p className="text-center text-gray-400">No track selected</p>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentTime = Math.floor((progress / 100) * track.duration);

  return (
    <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white p-8 rounded-2xl shadow-2xl">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-shrink-0">
          <div className="w-48 h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-xl">
            <div className="text-center">
              <div className="text-6xl mb-2">🎵</div>
              <p className="text-xs opacity-75">Album Art</p>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-3xl font-bold mb-2">{track.title}</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium backdrop-blur">
                {track.genre}
              </span>
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium backdrop-blur">
                {track.mood}
              </span>
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium backdrop-blur">
                {track.tempo}
              </span>
            </div>
            {track.instruments.length > 0 && (
              <p className="text-sm text-gray-300 mb-2">
                Instruments: {track.instruments.join(', ')}
              </p>
            )}
            {track.description && (
              <p className="text-sm text-gray-300 italic">{track.description}</p>
            )}
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm">{formatTime(currentTime)}</span>
              <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-sm">{formatTime(track.duration)}</span>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-4">
                <button className="p-3 hover:bg-white/10 rounded-full transition-all">
                  <SkipBack className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(!isPlaying);
                    if (!isPlaying) {
                      const interval = setInterval(() => {
                        setProgress(prev => {
                          if (prev >= 100) {
                            clearInterval(interval);
                            setIsPlaying(false);
                            return 0;
                          }
                          return prev + 0.5;
                        });
                      }, 100);
                    }
                  }}
                  className="p-4 bg-white text-gray-900 rounded-full hover:scale-110 transition-all shadow-xl"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6" fill="currentColor" />
                  ) : (
                    <Play className="w-6 h-6" fill="currentColor" />
                  )}
                </button>
                <button className="p-3 hover:bg-white/10 rounded-full transition-all">
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="p-3 hover:bg-white/10 rounded-full transition-all"
                >
                  <Heart
                    className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`}
                  />
                </button>
                <div className="flex items-center gap-2">
                  <Volume2 className="w-5 h-5" />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-24"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
