import { inferAll } from "../ml-engine";

export interface RiskAnalysisResult {
  overallScore: number;
  severity: "Low" | "Moderate" | "High" | "Critical";
  diseaseRisks: any[];
}

export function analyzeRisks(
  bodyMetrics: any,
  lifestyleMetrics: any,
  riskSignals: any
): RiskAnalysisResult {
  // Use existing ml-engine deterministic logic
  const userData = { ...bodyMetrics, ...lifestyleMetrics, ...riskSignals };
  const mlResults = inferAll(userData);
  
  // Convert mlResults object back to an array for easier database storage
  const diseaseRisks = Object.entries(mlResults).map(([key, value]: [string, any]) => {
    let riskLevel = "Low";
    if (value.riskPercent >= 70) riskLevel = "Critical";
    else if (value.riskPercent >= 50) riskLevel = "High";
    else if (value.riskPercent >= 30) riskLevel = "Moderate";
    
    return {
      diseaseKey: key,
      diseaseName: value.name,
      riskPercent: value.riskPercent,
      riskLevel,
      factors: value.matchedRules.map((r: any) => ({
        condition: r.rule,
        weight: r.weight
      }))
    };
  });

  // Calculate overall score (100 - average risk)
  const avgRisk = diseaseRisks.reduce((acc, curr) => acc + curr.riskPercent, 0) / (diseaseRisks.length || 1);
  const overallScore = Math.max(1, Math.min(100, Math.round(100 - avgRisk)));

  let severity: "Low" | "Moderate" | "High" | "Critical" = "Low";
  if (overallScore <= 40) severity = "Critical";
  else if (overallScore <= 60) severity = "High";
  else if (overallScore <= 80) severity = "Moderate";

  return {
    overallScore,
    severity,
    diseaseRisks
  };
}
