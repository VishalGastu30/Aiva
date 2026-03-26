export async function generateWithQwen(prompt: string, options?: { temperature?: number, maxTokens?: number }): Promise<string> {
  const defaultOptions = { temperature: 0.1, maxTokens: 800 };
  const finalOptions = { ...defaultOptions, ...options };

  try {
    const res = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'qwen2.5:1.5b-instruct',
        prompt,
        stream: false,
        options: {
          temperature: finalOptions.temperature,
          num_predict: finalOptions.maxTokens
        }
      })
    });

    if (!res.ok) {
      throw new Error(`Ollama request failed with status: ${res.status}`);
    }

    const data = await res.json();
    return data.response?.trim() || "No response generated.";
  } catch (error) {
    console.error("Qwen Service Error:", error);
    // Silent fallback text for offline mode
    return "Aiva (Offline Mode): The Qwen intelligence node is currently unreachable. Please ensure the local LLM engine is running on port 11434 to receive personalized AI generation.";
  }
}

export const Prompts = {
  habitPlan: (risks: string) => `You are Aiva, an expert behavioral psychology AI. Given these patient risks: ${risks}, create a prioritized 3-step actionable habit plan. Be highly specific. Format as JSON array of objects with keys: title, description, difficulty (easy/medium/hard).`,
  doctorSummary: (score: number, risks: string) => `You are Aiva. Generate a clinical markdown summary for a patient. Aiva Index: ${score}/100. Risks: ${risks}. Structure with: # Clinical Executive Summary, ## Risk Profile Analysis, ## Elevated Physiological Vectors, ## Targeted Interventions. Keep the tone highly clinical, objective, and authoritative.`,
  symptomExplanation: (symptoms: string) => `You are Aiva. The user reported these symptoms: ${symptoms}. Give a brief, non-diagnostic explanation of what physiological systems might be involved, and suggest when to seek medical care.`
};
