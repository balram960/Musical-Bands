import { useState } from 'react';
import { Music, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';

const GENRES = [
  { value: 'hindustani', label: 'Hindustani Classical', region: 'Indian' },
  { value: 'karnataka', label: 'Karnatak Classical', region: 'Indian' },
  { value: 'bollywood', label: 'Bollywood', region: 'Indian' },
  { value: 'arabic-classical', label: 'Arabic Classical', region: 'Arabic' },
  { value: 'arabic-pop', label: 'Arabic Pop', region: 'Arabic' },
  { value: 'khaleeji', label: 'Khaleeji', region: 'Arabic' },
  { value: 'pop', label: 'Pop', region: 'Western' },
  { value: 'rock', label: 'Rock', region: 'Western' },
  { value: 'jazz', label: 'Jazz', region: 'Western' },
  { value: 'electronic', label: 'Electronic', region: 'Western' },
  { value: 'hip-hop', label: 'Hip Hop', region: 'Western' },
  { value: 'classical', label: 'Western Classical', region: 'Western' },
  { value: 'blues', label: 'Blues', region: 'Western' },
  { value: 'country', label: 'Country', region: 'Western' },
  { value: 'reggae', label: 'Reggae', region: 'Caribbean' },
  { value: 'latin', label: 'Latin', region: 'Latin' },
  { value: 'african', label: 'African', region: 'African' },
  { value: 'folk', label: 'Folk', region: 'World' },
];

const INSTRUMENTS = [
  'Sitar', 'Tabla', 'Harmonium', 'Sarangi', 'Bansuri', 'Veena', 'Mridangam', 'Ghatam',
  'Oud', 'Qanun', 'Ney', 'Riq', 'Darbuka', 'Mizmar',
  'Piano', 'Guitar', 'Drums', 'Bass', 'Violin', 'Cello', 'Saxophone', 'Trumpet',
  'Flute', 'Clarinet', 'Synthesizer', 'Electric Guitar', 'Acoustic Guitar',
  'Vocals', 'Orchestra', 'Strings', 'Brass', 'Woodwinds', 'Percussion'
];

const MOODS = [
  'Energetic', 'Calm', 'Happy', 'Melancholic', 'Romantic', 'Spiritual',
  'Aggressive', 'Peaceful', 'Uplifting', 'Dark', 'Mysterious', 'Celebratory'
];

const TEMPOS = ['Slow', 'Medium', 'Fast', 'Variable'];

interface MusicGeneratorProps {
  onGenerate: () => void;
}

export default function MusicGenerator({ onGenerate }: MusicGeneratorProps) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [selectedInstruments, setSelectedInstruments] = useState<string[]>([]);
  const [mood, setMood] = useState('');
  const [tempo, setTempo] = useState('Medium');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState(180);
  const [isGenerating, setIsGenerating] = useState(false);
  const [regionFilter, setRegionFilter] = useState<string>('All');

  const regions = ['All', ...Array.from(new Set(GENRES.map(g => g.region)))];

  const filteredGenres = regionFilter === 'All'
    ? GENRES
    : GENRES.filter(g => g.region === regionFilter);

  const toggleInstrument = (instrument: string) => {
    setSelectedInstruments(prev =>
      prev.includes(instrument)
        ? prev.filter(i => i !== instrument)
        : [...prev, instrument]
    );
  };

  const handleGenerate = async () => {
    if (!title || !genre || selectedInstruments.length === 0 || !mood) {
      alert('Please fill in all required fields');
      return;
    }

    setIsGenerating(true);

    try {
      const { error } = await supabase.from('tracks').insert({
        title,
        genre,
        instruments: selectedInstruments,
        mood,
        tempo,
        description,
        duration,
        is_public: true,
      });

      if (error) throw error;

      setTitle('');
      setGenre('');
      setSelectedInstruments([]);
      setMood('');
      setTempo('Medium');
      setDescription('');
      setDuration(180);

      onGenerate();
    } catch (error) {
      console.error('Error generating track:', error);
      alert('Failed to generate track');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex items-center gap-3 mb-6">
        <Music className="w-8 h-8 text-blue-600" />
        <h2 className="text-3xl font-bold text-gray-900">Create Your Music</h2>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Track Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
            placeholder="Give your track a name"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Music Genre *
          </label>
          <div className="flex gap-2 mb-3 flex-wrap">
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => setRegionFilter(region)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  regionFilter === region
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredGenres.map((g) => (
              <button
                key={g.value}
                onClick={() => setGenre(g.value)}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  genre === g.value
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-2 border-gray-200'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Instruments * (Select multiple)
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-64 overflow-y-auto p-2 border-2 border-gray-200 rounded-lg">
            {INSTRUMENTS.map((instrument) => (
              <button
                key={instrument}
                onClick={() => toggleInstrument(instrument)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedInstruments.includes(instrument)
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {instrument}
              </button>
            ))}
          </div>
          {selectedInstruments.length > 0 && (
            <p className="text-sm text-gray-600 mt-2">
              Selected: {selectedInstruments.join(', ')}
            </p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Mood *
            </label>
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
            >
              <option value="">Select mood</option>
              {MOODS.map((m) => (
                <option key={m} value={m.toLowerCase()}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Tempo
            </label>
            <select
              value={tempo}
              onChange={(e) => setTempo(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
            >
              {TEMPOS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Duration (seconds)
          </label>
          <input
            type="range"
            min="30"
            max="600"
            step="30"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full"
          />
          <p className="text-sm text-gray-600 mt-1">
            {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Description (Optional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none resize-none"
            placeholder="Describe the vibe or style you want..."
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Music
            </>
          )}
        </button>
      </div>
    </div>
  );
}
