export function detectEarlyWarnings(diseaseRisks: any[], lastSeverity: string | null) {
  const warnings: any[] = [];
  
  // High-priority disease risks
  diseaseRisks.forEach(risk => {
    if (risk.riskPercent >= 80) {
      warnings.push({
        type: "CRITICAL_RISK",
        title: `${risk.diseaseName} Escalation`,
        message: `Your physiological markers indicate a critical >80% vector for ${risk.diseaseName}. Medical consultation strongly advised.`,
        level: "red"
      });
    } else if (risk.riskPercent >= 60 && risk.trend === 'worsening') {
      warnings.push({
        type: "WORSENING_TREND",
        title: `Rapid ${risk.diseaseName} Progression`,
        message: `Your risk vector for ${risk.diseaseName} is accelerating. Immediate lifestyle intervention required.`,
        level: "orange"
      });
    }
  });

  return warnings;
}
