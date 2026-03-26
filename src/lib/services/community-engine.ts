export function getCommunityCohortKeys(age: number, bmi: number) {
  const ageGroup = Math.floor(age / 10) * 10;
  let bmiGroup = "normal";
  if (bmi < 18.5) bmiGroup = "underweight";
  else if (bmi >= 25 && bmi < 30) bmiGroup = "overweight";
  else if (bmi >= 30) bmiGroup = "obese";

  return [
    `age_${ageGroup}s`,
    `bmi_${bmiGroup}`,
    `age_${ageGroup}s_bmi_${bmiGroup}`
  ];
}

// In a real app this would query the CommunityAggregate table
export async function getCohortInsights(age: number, bmi: number, score: number) {
  const cohort = `age_${Math.floor(age/10)*10}s`;
  const mockAvgScore = 68; // Mocked aggregate
  
  return {
    cohort,
    averageScore: mockAvgScore,
    percentile: score > mockAvgScore ? "Top 30%" : "Bottom 40%",
    insight: score > mockAvgScore 
      ? `Your Aiva index is higher than average for your age cohort (${cohort}).`
      : `Your Aiva index is below the baseline for your cohort. Interventions can quickly reverse this.`
  };
}
