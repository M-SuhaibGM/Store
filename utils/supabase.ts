import { createClient } from '@supabase/supabase-js';

const bucket = 'backet';

// Ensure these match your .env.local keys exactly
export const supabase = createClient(
  process.env.SUPABASE_URL as string,
  process.env.SUPABASE_KEY as string
);

export const uploadImage = async (image: File) => {
  const timestamp = Date.now();
  const newName = `${timestamp}-${image.name}`;

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(newName, image, { 
      cacheControl: '3600',
      upsert: false 
    });

  if (error) {
    // This console log is key! It will tell you if it's an RLS, 
    // size, or bucket name issue in your terminal.
    console.error('Supabase Upload Error Details:', error);
    throw new Error(`Image upload failed: ${error.message}`);
  }

  return supabase.storage.from(bucket).getPublicUrl(newName).data.publicUrl;
};

export const deleteImage = async (url: string) => {
  // Extract the path after /public/ or the bucket name
  // A safer way to get the path for the .remove() method:
  const urlParts = url.split('/');
  const fileName = urlParts[urlParts.length - 1];
  
  const { error } = await supabase.storage.from(bucket).remove([fileName]);
  
  if (error) {
    console.error('Supabase Delete Error:', error);
    throw error;
  }
};