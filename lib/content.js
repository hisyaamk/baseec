import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "node:crypto";
import { isDeepStrictEqual } from "node:util";

// --- Local Json Fallback ---
const contentFilePath = path.join(process.cwd(), "data", "content.json");
let localSave = Promise.resolve();

function queueLocalSave(write) {
  const save = localSave.then(write);
  localSave = save.catch(() => {});
  return save;
}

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

async function getStoredContent(supabase) {
  const { data, error } = await supabase
    .from("content_store")
    .select("payload")
    .eq("id", "main")
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getContent({ strict = false } = {}) {
  const { supabase } = await import("./supabase.js");

  if (supabase) {
    try {
      const stored = await getStoredContent(supabase);
      if (stored?.payload) {
        const { _kitchenRevision, ...content } = stored.payload;
        return content;
      }
    } catch (err) {
      if (strict) throw err;
      console.error("Failed to read DB. Falling back to local json", err);
    }
  }

  return getLocalContent();
}

export async function setContent(data) {
  const { supabase } = await import("./supabase.js");

  if (supabase) {
    const { error } = await supabase
      .from("content_store")
      .upsert({
        id: "main",
        payload: { ...data, _kitchenRevision: randomUUID() },
      });
    if (error) throw error;
    return;
  }

  await queueLocalSave(() => setLocalContent(data));
}

export async function updateContentSection(section, previous, items) {
  const { supabase } = await import("./supabase.js");
  const matches = (content) =>
    isDeepStrictEqual(content?.[section] ?? [], previous);

  if (!supabase) {
    return queueLocalSave(async () => {
      const current = await getLocalContent();
      if (!matches(current)) return false;
      await setLocalContent({ ...current, [section]: items });
      return true;
    });
  }

  // Compare the stored revision before writing so other sections can save concurrently.
  for (let attempt = 0; attempt < 4; attempt++) {
    const stored = await getStoredContent(supabase);
    const current = stored?.payload ?? (await getLocalContent());
    if (!matches(current)) return false;

    const payload = {
      ...current,
      [section]: items,
      _kitchenRevision: randomUUID(),
    };
    const table = supabase.from("content_store");
    if (!stored) {
      const { error } = await table.insert({ id: "main", payload });
      if (!error) return true;
      if (error.code !== "23505") throw error;
      continue;
    }
    const write = table.update({ payload }).eq("id", "main");
    const revision = stored.payload?._kitchenRevision;
    const revisionFilter =
      revision == null
        ? write.is("payload->>_kitchenRevision", null)
        : write.eq("payload->>_kitchenRevision", revision);
    const { data, error } = await revisionFilter.select("id").maybeSingle();
    if (error) throw error;
    if (data) return true;
  }
  return false;
}
