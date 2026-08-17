import { NextRequest, NextResponse } from 'next/server';
import { evaluateInvestorReadiness } from '@/lib/geminiService';

export async function POST(req: NextRequest) {
  try {
    const { pitchData } = await req.json();

    if (!pitchData || !pitchData.title) {
      return NextResponse.json({ error: 'Valid pitch data is required.' }, { status: 400 });
    }

    const evaluation = await evaluateInvestorReadiness(pitchData);
    return NextResponse.json({ success: true, evaluation });
  } catch (error: any) {
    console.error('Error in /api/evaluate-pitch:', error);
    return NextResponse.json({ error: error.message || 'Evaluation failed.' }, { status: 500 });
  }
}
