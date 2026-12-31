import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

export interface GalleryUploadRow {
  id: string;
  frame_number: string;
  title: string;
  category: 'Shutter Stories Winners' | 'Crew Clicks' | 'Event Coverage' | 'Cinematography';
  photographer: string;
  unit: string;
  event_or_place: string;
  date: string;
  camera: string;
  lens: string;
  aperture: string;
  shutter: string;
  iso: string;
  image_url: string;
  storage_path: string;
  uploaded_by_email: string;
  approved: boolean;
  created_at: string;
}
