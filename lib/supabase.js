import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

// Safe client connection logic (prevent crashing if keys missing during build)
export const supabase = supabaseUrl && supabaseKey 
  ? createClient(supabaseUrl, supabaseKey)
  : null;

// File Upload helper
export async function uploadFile(file, folder = 'images') {
  if (!supabase) throw new Error('Supabase client not configured. Missing ENV.');

  // Create a unique filename
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
  const filePath = `${folder}/${fileName}`;

  // Upload to 'uploads' bucket
  const { data, error } = await supabase.storage
    .from('uploads')
    .upload(filePath, file, { upsert: false });

  if (error) {
    throw error;
  }

  // Generate public URL
  const { data: publicUrlData } = supabase.storage
    .from('uploads')
    .getPublicUrl(filePath);

  return publicUrlData.publicUrl;
}
