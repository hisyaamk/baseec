import { promises as fs } from 'fs';
import path from 'path';

// --- Local Json Fallback ---
const contentFilePath = path.join(process.cwd(), 'data', 'content.json');

async function getLocalContent() {
  try {
    const fileContent = await fs.readFile(contentFilePath, 'utf8');
    return JSON.parse(fileContent);
  } catch (err) {
    return null;
  }
}

async function setLocalContent(data) {
  await fs.writeFile(contentFilePath, JSON.stringify(data, null, 2), 'utf8');
}

// --- Universal Data Handler ---
// This uses Vercel friendly Supabase, but falls back to local JSON 
// if API keys are missing (perfect for dev environment before deploy)

export async function getContent() {
  const { supabase } = await import('./supabase.js');

  // Supabase Active
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('content_store')
        .select('payload')
        .eq('id', 'main')
        .single();
        
      if (!error && data?.payload) {
        return data.payload;
      }
    } catch(err) {
       console.error("Failed to read DB. Falling back to local json", err);
    }
  }
  
  // Return local file
  return getLocalContent();
}

export async function setContent(data) {
  const { supabase } = await import('./supabase.js');

  // Supabase Active
  if (supabase) {
    try {
      const { error } = await supabase
        .from('content_store')
        .upsert({ id: 'main', payload: data });
        
      if (error) throw error;
      return;
    } catch(err) {
       console.error("Database save failed. Falling back to local json");
    }
  }

  // Backup write local file
  await setLocalContent(data);
}

