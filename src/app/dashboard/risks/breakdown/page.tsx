"use client";

import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, AlertTriangle, Info } from "lucide-react";
import { useRouter } from "next/navigation";
import { useHealthStore } from "@/store/useHealthStore";
import { Suspense } from "react";

const DISEASE_LABELS: Record<string, string> = {
  diabetes: "Diabetes",
  heart: "Heart Disease",
  hypertension: "Hypertension",
  obesity: "Obesity",
  anxiety: "Anxiety",
  liver: "Liver Disease",
};

function getRiskColor(level: string) {
  if (level === "Low") return "#39ff6e";
  if (level === "Moderate") return "#c9a84c";
  if (level === "High") return "#ff3b3b";
  return "#ff3b3b";
}

function BreakdownContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const results = useHealthStore(s => s.results);
  
  const diseaseKey = searchParams.get('disease') || 'diabetes';
  const disease = results?.[diseaseKey];
  const diseaseName = DISEASE_LABELS[diseaseKey] || diseaseKey;

  if (!disease) {
    return (
      <main className="pt-28 pb-40 px-6 max-w-screen-lg mx-auto relative z-10">
        <p className="text-muted-foreground text-center py-20">No analysis data available for {diseaseName}.</p>
      </main>
    );
  }

  const riskColor = getRiskColor(disease.riskLevel);

  return (
    <main className="pt-28 pb-40 px-6 max-w-screen-lg mx-auto relative z-10">
      <button onClick={() => router.back()} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Risk Matrix
      </button>

      <header className="mb-12">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <span className="text-xs font-bold uppercase tracking-widest mb-2 inline-block" style={{ color: riskColor }}>
            {disease.riskLevel} Risk — {disease.riskPercent}%
          </span>
          <h1 className="text-4xl font-heading font-bold">{diseaseName}: Why This Score?</h1>
          <p className="text-muted-foreground mt-2 max-w-lg">
            The Vitreous AI engine identified {disease.matchedRules.length} contributing factor{disease.matchedRules.length !== 1 ? 's' : ''} from your actual profile.
          </p>
        </motion.div>
      </header>

      <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-xl mb-8">
        <div className="flex items-center gap-2 mb-6">
          <AlertTriangle className="w-5 h-5" style={{ color: riskColor }} />
          <h2 className="font-heading font-bold text-lg">Causal Factor Breakdown</h2>
        </div>
        
        {disease.matchedRules.length === 0 ? (
          <p className="text-muted-foreground text-sm italic">No significant risk factors were triggered for this disease category.</p>
        ) : (
          <div className="space-y-4">
            {disease.matchedRules.map((f, i) => (
              <motion.div
                key={f.condition}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border/30"
              >
                <div>
                  <p className="font-medium text-sm">{f.condition.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Factor</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-24 bg-background rounded-full h-1.5 overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min(100, (f.weight / 35) * 100)}%` }} />
                  </div>
                  <span className="text-sm font-bold text-primary w-8 text-right">+{f.weight}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-[#1d1b19] rounded-2xl p-8 border border-border/50">
        <div className="flex items-start gap-3">
          <Info className="text-primary w-5 h-5 mt-0.5 shrink-0" />
          <div>
            <h3 className="font-heading font-bold mb-2">AI Explanation</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {disease.description}. Your total accumulated weight score is {disease.score} against a threshold of {disease.threshold}, resulting in a {disease.riskPercent}% risk classification ({disease.riskLevel}).
              {disease.matchedRules.length > 0 && ` The primary drivers are: ${disease.matchedRules.slice(0, 3).map(r => r.condition.replace(/_/g, ' ')).join(', ')}.`}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function RiskBreakdownPage() {
  return (
    <Suspense fallback={<div className="pt-28 px-6 text-muted-foreground">Loading...</div>}>
      <BreakdownContent />
    </Suspense>
  );
}
