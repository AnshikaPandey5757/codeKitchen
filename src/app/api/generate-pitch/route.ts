import { NextRequest, NextResponse } from 'next/server';
import { generatePitchFromIdea } from '@/lib/geminiService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { rawIdea } = body;

    if (!rawIdea || typeof rawIdea !== 'string' || rawIdea.trim().length === 0) {
      return NextResponse.json({ error: 'Please provide a valid raw idea text.' }, { status: 400 });
    }

    const pitchData = await generatePitchFromIdea(rawIdea);
    return NextResponse.json({ success: true, pitchData });
  } catch (error: any) {
    console.error('Error in /api/generate-pitch:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate pitch.' }, { status: 500 });
  }
}
