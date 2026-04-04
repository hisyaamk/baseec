import { NextResponse } from 'next/server';
import { uploadFile } from '../../../lib/supabase';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json({ error: 'No file received.' }, { status: 400 });
    }

    const url = await uploadFile(file);

    return NextResponse.json({ success: true, url });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: 'Upload failed: Ensure Supabase configured & Bucket "uploads" exists' }, { status: 500 });
  }
}
