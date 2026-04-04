import { NextResponse } from 'next/server';
import { getContent, setContent } from '../../../lib/content';

export async function GET() {
  const data = await getContent();
  
  if (!data) {
    return NextResponse.json({ error: 'Data not found' }, { status: 404 });
  }
  
  return NextResponse.json(data);
}

export async function POST(request) {
  try {
    const body = await request.json();
    await setContent(body);
    return NextResponse.json({ success: true, message: 'Content updated successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update content' }, { status: 500 });
  }
}
