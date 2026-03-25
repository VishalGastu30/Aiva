import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session?.userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { analysisRunId, doctorSummary } = await request.json();
    if (!analysisRunId || !doctorSummary) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    // Verify ownership
    const run = await prisma.analysisRun.findUnique({
      where: { id: analysisRunId }
    });

    if (!run || run.userId !== session.userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const summary = await prisma.doctorSummary.upsert({
      where: { analysisRunId },
      update: { llmGeneratedText: doctorSummary, generatedAt: new Date() },
      create: {
        analysisRunId,
        llmGeneratedText: doctorSummary,
      }
    });

    return NextResponse.json({ success: true, summary });
  } catch (err) {
    console.error('Save summary error:', err);
    return NextResponse.json({ error: 'Failed to save summary' }, { status: 500 });
  }
}
