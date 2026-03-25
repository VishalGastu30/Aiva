import { pipeline } from '@xenova/transformers';

/**
 * Singleton for the local feature-extraction pipeline using all-MiniLM-L6-v2.
 * Used for semantic search of symptom descriptions vs the knowledge base.
 */
class EmbedderPipeline {
  static task = 'feature-extraction';
  static model = 'Supabase/gte-small'; // Standard fast replacement for all-MiniLM-L6-v2
  static instance: any = null;

  static async getInstance(progress_callback?: any) {
    if (this.instance === null) {
      this.instance = await pipeline(this.task as any, this.model, { progress_callback });
    }
    return this.instance;
  }
}

/**
 * Computes cosine similarity between two numeric vectors.
 */
export function cosineSimilarity(vecA: number[], vecB: number[]) {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * Embeds a text string into a 384-dimensional dense vector locally.
 */
export async function embedText(text: string): Promise<number[]> {
  const extractor = await EmbedderPipeline.getInstance();
  const output = await extractor(text, { pooling: 'mean', normalize: true });
  return Array.from(output.data);
}

/**
 * Generates the Doctor Mode clinical summary using the local/remote Qwen2.5-1.5B-Instruct endpoint.
 */
export async function generateClinicalReport(patientData: any, analysisResults: any): Promise<string> {
  const prompt = `
You are an expert medical AI (Vitreous Hearth engine).
Given the following patient profile and computed disease risks, write a formal Doctor Mode summary.
Be concise, use clinical terminology. Outline demographics, high risks, and clinical recommendations in a structured format.

Patient Profile: ${JSON.stringify(patientData)}
Analysis Results: ${JSON.stringify(analysisResults)}
  `.trim();

  try {
    // Expected local Ollama or vLLM endpoint hosting Qwen2.5-1.5B
    const response = await fetch(process.env.LLM_ENDPOINT || 'http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.LLM_MODEL || 'qwen2.5:1.5b-instruct',
        prompt,
        stream: false,
        options: {
          temperature: 0.1,
          num_predict: 500,
        }
      })
    });

    if (!response.ok) throw new Error("LLM endpoint unavailable");
    const json = await response.json();
    return json.response;

  } catch (err) {
    console.error("LLM Generation Error:", err);
    // Fallback deterministic string if AI server is down
    return `[FALLBACK MODE - AI SERVER OFFLINE]\n\nPatient requires assessment. Risks detected:\n${Object.keys(analysisResults).join(', ')}`;
  }
}
