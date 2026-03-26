import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { inferAll, UserData } from '@/lib/ml-engine';
import { getSession } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    const body = await request.json();
    const userData: UserData = body.userData;

    // Run inference
    const results = inferAll(userData);
    const risks = Object.values(results).map(r => r.riskPercent || 0);
    const overallScore = risks.length > 0 ? Math.round(risks.reduce((a, b) => a + b, 0) / risks.length) : 0;

    console.log('Final Analysis Data:', {
      userId: session?.userId || null,
      overallScore,
      userData: {
        bmi: userData?.bmi,
        age: userData?.age,
        sleep: userData?.sleep,
        water: userData?.water,
        exercise: userData?.exercise,
        stress: userData?.stress,
        screentime: userData?.screentime,
        meals: userData?.meals,
        lateeating: userData?.lateeating,
        smoking: userData?.smoking,
        alcohol: userData?.alcohol,
        meds: userData?.meds,
      }
    });

    // Persist to database
    const analysisRun = await prisma.analysisRun.create({
      data: {
        userId: session?.userId || null,
        overallScore,
        status: 'COMPLETED',
        bodyMetrics: {
          create: {
            height: Number(body.height) || 0,
            weight: Number(body.weight) || 0,
            bmi: Number(userData.bmi) || 0,
            age: Number(userData.age) || 0,
            sex: body.sex || 'Unknown',
            restingHr: body.restingHr ? Number(body.restingHr) : null,
          }
        },
        lifestyleMetrics: {
          create: {
            sleep: Number(userData.sleep) || 0,
            water: userData.water || 'Unknown',
            exercise: userData.exercise || 'Unknown',
            stress: Number(userData.stress) || 0,
            screentime: Number(userData.screentime) || 0,
            dietType: body.dietType || 'Mixed',
            meals: userData.meals || 'Unknown',
            lateeating: userData.lateeating || 'Never',
          }
        },
        riskSignals: {
          create: {
            smoking: userData.smoking || 'Never',
            alcohol: userData.alcohol || 'None',
            meds: userData.meds || 'No',
            familyHistory: userData.familyHistory || [],
            currentConds: userData.currentConditions || [],
          }
        },
        diseaseRisks: {
          create: Object.entries(results).map(([disease, result]) => ({
            diseaseName: disease,
            riskPercent: result.riskPercent,
            riskLevel: result.riskLevel,
            description: result.description,
            factors: {
              create: result.matchedRules.map(rule => ({
                condition: rule.condition,
                weight: rule.weight,
              }))
            }
          }))
        }
      },
      include: {
        diseaseRisks: {
          include: { factors: true }
        }
      }
    });

    return NextResponse.json({
      id: analysisRun.id,
      overallScore,
      results,
      diseaseRisks: analysisRun.diseaseRisks,
    });

  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const analyses = await prisma.analysisRun.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
      include: {
        bodyMetrics: true,
        diseaseRisks: true,
      }
    });

    return NextResponse.json(analyses);
  } catch (error) {
    console.error('Fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch history' }, { status: 500 });
  }
}
