/*
  # Music System Database Schema

  1. New Tables
    - `tracks`
      - `id` (uuid, primary key) - Unique identifier for each track
      - `title` (text) - Track title/name
      - `genre` (text) - Music genre (Hindustani, Karnatak, Arabic, Pop, Rock, etc.)
      - `sub_genre` (text) - Sub-genre specification
      - `instruments` (text array) - List of instruments used
      - `mood` (text) - Mood/vibe of the track
      - `duration` (integer) - Duration in seconds
      - `tempo` (text) - Tempo (slow, medium, fast)
      - `description` (text) - User's description/prompt
      - `audio_url` (text) - URL to the audio file (if available)
      - `thumbnail_url` (text) - Cover art URL
      - `is_public` (boolean) - Whether track is public
      - `play_count` (integer) - Number of plays
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `tracks` table
    - Add policy for anyone to read public tracks
    - Add policy for anyone to create tracks (for demo purposes)
    - Add policy for anyone to read all tracks (for demo purposes)
*/

CREATE TABLE IF NOT EXISTS tracks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  genre text NOT NULL,
  sub_genre text DEFAULT '',
  instruments text[] DEFAULT '{}',
  mood text DEFAULT 'neutral',
  duration integer DEFAULT 180,
  tempo text DEFAULT 'medium',
  description text DEFAULT '',
  audio_url text DEFAULT '',
  thumbnail_url text DEFAULT '',
  is_public boolean DEFAULT true,
  play_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view public tracks"
  ON tracks FOR SELECT
  USING (is_public = true);

CREATE POLICY "Anyone can create tracks"
  ON tracks FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update tracks"
  ON tracks FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete tracks"
  ON tracks FOR DELETE
  USING (true);

CREATE INDEX IF NOT EXISTS idx_tracks_genre ON tracks(genre);
CREATE INDEX IF NOT EXISTS idx_tracks_created_at ON tracks(created_at DESC);