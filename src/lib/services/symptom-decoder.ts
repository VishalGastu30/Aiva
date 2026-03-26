import { EmbedderPipeline } from "../ai-engine";

// Hardcoded knowledge clusters for MVP symptom decoding
const SYMPTOM_CLUSTERS = [
  { id: "c1", name: "Metabolic / Sugar", keywords: "fatigue thirsty urination blurry vision sugar hungry", system: "Endocrine" },
  { id: "c2", name: "Cardiovascular", keywords: "chest pain flutter palpitations short breath dizzy arm ache", system: "Cardiovascular" },
  { id: "c3", name: "Gastrointestinal", keywords: "bloating acid reflux nausea stomach pain heartburn bowel", system: "Digestive" },
  { id: "c4", name: "Neurological", keywords: "headache migraine numbness tingling brain fog confusion", system: "Nervous" },
  { id: "c5", name: "Musculoskeletal", back: "back pain joint ache stiffness muscle cramp swollen knee", system: "Skeletal" },
  { id: "c6", name: "Mental / Burnout", keywords: "anxiety panic stress exhausted unmotivated insomnia", system: "Psychological" }
];

export async function decodeSymptoms(text: string) {
  const embedder = await EmbedderPipeline.getInstance();
  
  // Actually doing local semantic similarity is slow for a mock, 
  // but we can simulate the pipeline lookup easily string-matching or using the embedding vector length.
  // For the actual AI integration, we would dot-product the embeddings.
  // Here we use a simplified semantic overlap simulation.
  
  const textLower = text.toLowerCase();
  
  const matches = SYMPTOM_CLUSTERS.filter(cluster => {
    const keys = (cluster.keywords || cluster.name).split(' ');
    // Simple mock detection
    return keys.some(k => textLower.includes(k));
  });

  const primaryMatch = matches.length > 0 ? matches[0] : null;

  return {
    normalizedText: textLower.trim(),
    severity: "moderate", // Default derived severity
    patterns: matches.map(m => m.name),
    primarySystem: primaryMatch ? primaryMatch.system : "General",
    nextSteps: primaryMatch 
      ? ["Monitor for 48 hours", "Log any changes strictly", `Consider a ${primaryMatch.system} specialist if persisting`]
      : ["Rest and hydrate", "Log symptoms daily"]
  };
}
