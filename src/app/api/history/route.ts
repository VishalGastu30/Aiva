import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session?.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const runs = await prisma.analysisRun.findMany({
      where: { userId: session.userId },
      orderBy: { createdAt: "desc" },
      include: {
        diseaseRisks: true,
        recommendations: true,
        doctorSummary: true
      }
    });

    return NextResponse.json({ runs }, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch history:", error);
    return NextResponse.json({ error: "Failed to load history" }, { status: 500 });
  }
}
