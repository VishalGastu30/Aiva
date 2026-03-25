import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateClinicalReport } from '@/lib/ai-engine';

export async function POST(request: NextRequest) {
  try {
    const { analysisRunId } = await request.json();

    if (!analysisRunId) {
      return NextResponse.json({ error: 'Missing analysisRunId' }, { status: 400 });
    }

    // Fetch the analysis context from Database
    const analysis = await prisma.analysisRun.findUnique({
      where: { id: analysisRunId },
      include: {
        bodyMetrics: true,
        lifestyleMetrics: true,
        riskSignals: true,
        diseaseRisks: {
          include: { factors: true }
        }
      }
    });

    if (!analysis) {
      return NextResponse.json({ error: 'Analysis not found' }, { status: 404 });
    }

    // Check if a generated summary already exists
    const existingSummary = await prisma.doctorSummary.findUnique({
      where: { analysisRunId }
    });

    if (existingSummary && existingSummary.llmGeneratedText) {
      return NextResponse.json({ summary: existingSummary.llmGeneratedText });
    }

    // Format data for the LLM prompt
    const patientData = {
      score: analysis.overallScore,
      body: analysis.bodyMetrics,
      lifestyle: analysis.lifestyleMetrics,
      signals: analysis.riskSignals,
    };

    const riskResults = analysis.diseaseRisks.map(r => ({
      disease: r.diseaseName,
      riskLevel: r.riskLevel,
      percent: r.riskPercent,
      drivers: r.factors.map(f => f.condition)
    }));

    // Invoke Qwen2.5 wrapper
    const summaryText = await generateClinicalReport(patientData, riskResults);

    // Persist Generation
    await prisma.doctorSummary.create({
      data: {
        analysisRunId,
        llmGeneratedText: summaryText,
        confidence: 0.95 // Mock confidence for UI purposes
      }
    });

    return NextResponse.json({ summary: summaryText });

  } catch (error) {
    console.error('Doctor Summary generation error:', error);
    return NextResponse.json({ error: 'AI generation failed' }, { status: 500 });
  }
}
