export interface Database {
  public: {
    Tables: {
      tracks: {
        Row: {
          id: string;
          title: string;
          genre: string;
          sub_genre: string;
          instruments: string[];
          mood: string;
          duration: number;
          tempo: string;
          description: string;
          audio_url: string;
          thumbnail_url: string;
          is_public: boolean;
          play_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          genre: string;
          sub_genre?: string;
          instruments?: string[];
          mood?: string;
          duration?: number;
          tempo?: string;
          description?: string;
          audio_url?: string;
          thumbnail_url?: string;
          is_public?: boolean;
          play_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          genre?: string;
          sub_genre?: string;
          instruments?: string[];
          mood?: string;
          duration?: number;
          tempo?: string;
          description?: string;
          audio_url?: string;
          thumbnail_url?: string;
          is_public?: boolean;
          play_count?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}

export type Track = Database['public']['Tables']['tracks']['Row'];
