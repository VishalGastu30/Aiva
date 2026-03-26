export function computeBurnout(lifestyle: any) {
  let score = 0;
  const factors: string[] = [];

  if (lifestyle.sleep < 6) { score += 30; factors.push("Severe sleep debt"); }
  else if (lifestyle.sleep < 7) { score += 15; factors.push("Mild sleep restriction"); }

  if (lifestyle.stress >= 8) { score += 40; factors.push("Critical psychological load"); }
  else if (lifestyle.stress >= 6) { score += 20; factors.push("Elevated chronic stress"); }

  if (lifestyle.screentime > 8) { score += 20; factors.push("Neuro-fatigue via prolonged digital exposure"); }
  
  if (lifestyle.exercise === "none") { score += 10; factors.push("Lack of physical stress-buffering"); }

  const burnoutRisk = Math.min(100, score);
  let severity = "Optimal";
  if (burnoutRisk > 75) severity = "Critical Burnout Imminent";
  else if (burnoutRisk > 50) severity = "High Exhaustion Threat";
  else if (burnoutRisk > 25) severity = "Early Warning Signs";

  return {
    burnoutRisk,
    severity,
    factors
  };
}
