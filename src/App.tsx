import { useEffect, useState } from 'react';
import { Music, Sparkles, Library } from 'lucide-react';
import { supabase } from './lib/supabase';
import type { Track } from './lib/types';
import MusicGenerator from './components/MusicGenerator';
import MusicPlayer from './components/MusicPlayer';
import MusicLibrary from './components/MusicLibrary';

function App() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [activeTab, setActiveTab] = useState<'create' | 'library'>('create');
  const [isLoading, setIsLoading] = useState(true);

  const fetchTracks = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('tracks')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setTracks(data);
      if (data.length > 0 && !selectedTrack) {
        setSelectedTrack(data[0]);
      }
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchTracks();
  }, []);

  const handleGenerate = () => {
    fetchTracks();
    setActiveTab('library');
  };

  const handleDeleteTrack = (trackId: string) => {
    setTracks(tracks.filter(t => t.id !== trackId));
    if (selectedTrack?.id === trackId) {
      setSelectedTrack(tracks[0] || null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg">
                <Music className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  music-system
                </h1>
                <p className="text-sm text-gray-600">Create music from around the world</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('create')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                  activeTab === 'create'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Sparkles className="w-5 h-5" />
                Create
              </button>
              <button
                onClick={() => setActiveTab('library')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                  activeTab === 'library'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Library className="w-5 h-5" />
                Library
                {tracks.length > 0 && (
                  <span className="px-2 py-1 bg-white/20 rounded-full text-xs">
                    {tracks.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {selectedTrack && (
            <MusicPlayer track={selectedTrack} />
          )}

          {activeTab === 'create' && (
            <MusicGenerator onGenerate={handleGenerate} />
          )}

          {activeTab === 'library' && (
            <div>
              {isLoading ? (
                <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
                  <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-gray-600">Loading your library...</p>
                </div>
              ) : (
                <MusicLibrary
                  tracks={tracks}
                  selectedTrack={selectedTrack}
                  onSelectTrack={setSelectedTrack}
                  onDeleteTrack={handleDeleteTrack}
                />
              )}
            </div>
          )}
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-16">
        <div className="text-center text-gray-600">
          <p className="text-sm">
            Supporting diverse music from around the world including Indian Classical, Arabic, and Western genres
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
