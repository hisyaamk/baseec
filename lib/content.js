import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "node:crypto";

// --- Local Json Fallback ---
const contentFilePath = path.join(process.cwd(), "data", "content.json");

async function getLocalContent() {
  try {
    const fileContent = await fs.readFile(contentFilePath, "utf8");
    return JSON.parse(fileContent);
  } catch (err) {
    return null;
  }
}

async function setLocalContent(data) {
  const temporaryPath = `${contentFilePath}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(temporaryPath, JSON.stringify(data, null, 2), "utf8");
    await fs.rename(temporaryPath, contentFilePath);
  } finally {
    await fs.rm(temporaryPath, { force: true });
  }
}

// --- Universal Data Handler ---
// This uses Vercel friendly Supabase, but falls back to local JSON
// if API keys are missing (perfect for dev environment before deploy)

export async function getContent({ strict = false } = {}) {
  const { supabase } = await import("./supabase.js");

  // Supabase Active
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("content_store")
        .select("payload")
        .eq("id", "main")
        .maybeSingle();

      if (error) throw error;

      if (data?.payload) {
        return data.payload;
      }
    } catch (err) {
      if (strict) throw err;
      console.error("Failed to read DB. Falling back to local json", err);
    }
  }

  // Return local file
  return getLocalContent();
}

export async function setContent(data) {
  const { supabase } = await import("./supabase.js");

  // Supabase Active
  if (supabase) {
    const { error } = await supabase
      .from("content_store")
      .upsert({ id: "main", payload: data });
    if (error) throw error;
    return;
  }

  // Backup write local file
  await setLocalContent(data);
}
