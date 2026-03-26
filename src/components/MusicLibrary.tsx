import { Music2, Calendar, Clock, Trash2 } from 'lucide-react';
import type { Track } from '../lib/types';
import { supabase } from '../lib/supabase';

interface MusicLibraryProps {
  tracks: Track[];
  selectedTrack: Track | null;
  onSelectTrack: (track: Track) => void;
  onDeleteTrack: (trackId: string) => void;
}

export default function MusicLibrary({
  tracks,
  selectedTrack,
  onSelectTrack,
  onDeleteTrack,
}: MusicLibraryProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDelete = async (trackId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this track?')) {
      const { error } = await supabase.from('tracks').delete().eq('id', trackId);
      if (!error) {
        onDeleteTrack(trackId);
      }
    }
  };

  if (tracks.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
        <Music2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-600 mb-2">No tracks yet</h3>
        <p className="text-gray-500">Create your first track to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Music2 className="w-7 h-7" />
          Your Music Library
        </h2>
        <p className="text-blue-100 mt-1">{tracks.length} tracks</p>
      </div>

      <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
        {tracks.map((track) => (
          <div
            key={track.id}
            onClick={() => onSelectTrack(track)}
            className={`p-6 hover:bg-gray-50 cursor-pointer transition-all ${
              selectedTrack?.id === track.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">
                  {track.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                    {track.genre}
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                    {track.mood}
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    {track.tempo}
                  </span>
                </div>

                {track.instruments.length > 0 && (
                  <p className="text-sm text-gray-600 mb-2 line-clamp-1">
                    🎸 {track.instruments.join(', ')}
                  </p>
                )}

                {track.description && (
                  <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                    {track.description}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDuration(track.duration)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(track.created_at)}
                  </span>
                  <span>
                    👁️ {track.play_count} plays
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={(e) => handleDelete(track.id, e)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  title="Delete track"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
