import { NextResponse } from "next/server";
import { uploadFile } from "../../../lib/supabase";
import { hasAdminSession } from "../../../lib/admin-auth";

const imageTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

export async function POST(request) {
  if (!(await hasAdminSession(request))) {
    return NextResponse.json(
      { error: "Sign in before uploading an image." },
      { status: 401 },
    );
  }
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (
      !(file instanceof File) ||
      !imageTypes.has(file.type) ||
      !file.size ||
      file.size > 4 * 1024 * 1024
    ) {
      return NextResponse.json(
        { error: "Choose a JPG, PNG, WebP, GIF, or AVIF image up to 4 MB." },
        { status: 400 },
      );
    }

    const url = await uploadFile(file);

    return NextResponse.json({ success: true, url });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      {
        error:
          'Upload failed: Ensure Supabase configured & Bucket "uploads" exists',
      },
      { status: 500 },
    );
  }
}
