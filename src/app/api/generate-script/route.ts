import { NextRequest, NextResponse } from 'next/server';
import { generateSpeechScript } from '@/lib/geminiService';

export async function POST(req: NextRequest) {
  try {
    const { pitchData } = await req.json();

    if (!pitchData) {
      return NextResponse.json({ error: 'Pitch data required.' }, { status: 400 });
    }

    const script = await generateSpeechScript(pitchData);
    return NextResponse.json({ success: true, script });
  } catch (error: any) {
    console.error('Error in /api/generate-script:', error);
    return NextResponse.json({ error: error.message || 'Script generation failed.' }, { status: 500 });
  }
}
