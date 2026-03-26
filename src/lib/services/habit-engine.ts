import { generateWithQwen, Prompts } from "./qwen-service";

export async function generateHabitPlan(riskFactors: any[]) {
  // Convert risks to a prompt string
  const riskStr = riskFactors.map(r => `${r.diseaseName}: ${r.riskPercent}%`).join(', ');
  
  try {
    const jsonStr = await generateWithQwen(Prompts.habitPlan(riskStr), { temperature: 0.2 });
    // Parse the markdown JSON block or raw JSON
    const cleanJsonStr = jsonStr.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJsonStr);
  } catch (e) {
    console.error("Habit Plan Generation Error", e);
    // Fallback deterministic plan
    return [
      { title: "Hydration Baseline", description: "Drink 500ml of water immediately upon waking.", difficulty: "easy" },
      { title: "Circadian Alignment", description: "Get 15 mins of morning sunlight to regulate cortisol.", difficulty: "medium" },
      { title: "Movement Snacks", description: "Perform 2 minutes of brisk movement every 90 minutes of sitting.", difficulty: "easy" }
    ];
  }
}
