import { NextRequest, NextResponse } from 'next/server';
import { refineSectionWithAI } from '@/lib/geminiService';

export async function POST(req: NextRequest) {
  try {
    const { sectionKey, currentContent, instruction } = await req.json();

    if (!sectionKey || !currentContent || !instruction) {
      return NextResponse.json({ error: 'Missing required parameters for section refinement.' }, { status: 400 });
    }

    const updated = await refineSectionWithAI(sectionKey, currentContent, instruction);
    return NextResponse.json({ success: true, updated });
  } catch (error: any) {
    console.error('Error in /api/refine-section:', error);
    return NextResponse.json({ error: error.message || 'Section refinement failed.' }, { status: 500 });
  }
}
