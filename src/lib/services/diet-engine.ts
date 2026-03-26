export function analyzeDietPatterns(lifestyle: any, body: any) {
  const insights = [];
  const scoreBase = 100;
  let deductions = 0;

  if (lifestyle.lateeating === "frequently") {
    deductions += 20;
    insights.push({ pattern: "Late Eating", impact: "High", narrative: "Eating close to bedtime disrupts circadian insulin sensitivity and limits restorative sleep phases." });
  }

  if (lifestyle.junkFoodFrequency === "daily") {
    deductions += 30;
    insights.push({ pattern: "Hyper-processed Overload", impact: "Critical", narrative: "Daily consumption of ultra-processed foods drives systemic inflammation and microbiome dysbiosis." });
  }

  if (body.glucose && body.glucose > 100) {
    deductions += 25;
    insights.push({ pattern: "Glucose Elevation", impact: "Critical", narrative: "Fasting glucose indicates early insulin resistance. Immediate dietary shift required." });
  }

  return {
    dietScore: Math.max(0, scoreBase - deductions),
    insights
  };
}
