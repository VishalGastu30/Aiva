"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ShieldAlert, ChevronRight } from "lucide-react";
import { useHealthStore } from "@/store/useHealthStore";

function getRiskColor(level: string) {
  if (level === "Low") return "#39ff6e";
  if (level === "Moderate") return "#c9a84c";
  if (level === "High") return "#ff3b3b";
  return "#ff3b3b";
}

const DISEASE_LABELS: Record<string, string> = {
  diabetes: "Diabetes",
  heart: "Heart Disease",
  hypertension: "Hypertension",
  obesity: "Obesity",
  anxiety: "Anxiety",
  liver: "Liver Disease",
};

export default function DiseaseRiskPage() {
  const router = useRouter();
  const results = useHealthStore(s => s.results);

  const diseases = results
    ? Object.entries(results).map(([key, r]) => ({
        key, name: DISEASE_LABELS[key] || key, risk: r.riskPercent, level: r.riskLevel, color: getRiskColor(r.riskLevel),
      })).sort((a, b) => b.risk - a.risk)
    : [];

  return (
    <main className="pt-28 pb-40 px-6 max-w-screen-xl mx-auto relative z-10">
      <header className="mb-12">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <ShieldAlert className="text-destructive w-7 h-7" />
            <h1 className="text-4xl font-heading font-bold">Disease Risk Matrix</h1>
          </div>
          <p className="text-muted-foreground max-w-xl">Full breakdown of all {diseases.length} assessed disease categories. Tap any row for a deeper explanation of causal factors.</p>
        </motion.div>
      </header>

      {diseases.length === 0 && (
        <p className="text-muted-foreground text-center py-20">No analysis results available. Please complete the health check first.</p>
      )}

      <div className="space-y-4">
        {diseases.map((d, i) => (
          <motion.div
            key={d.key}
            onClick={() => router.push(`/dashboard/risks/breakdown?disease=${d.key}`)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-2xl p-6 border border-border/50 shadow-xl flex items-center justify-between group hover:border-primary/30 transition-all cursor-pointer"
          >
            <div className="flex-1">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-heading font-bold text-lg">{d.name}</h3>
                <span className="text-2xl font-heading font-bold" style={{ color: d.color }}>{d.risk}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${d.risk}%` }}
                  transition={{ delay: i * 0.08 + 0.3, duration: 0.6 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: d.color, boxShadow: `0 0 12px ${d.color}40` }}
                />
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: d.color }}>{d.level} Risk</span>
                <span className="text-[10px] text-muted-foreground font-mono">AI_ENGINE_v3.0</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground ml-4 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
          </motion.div>
        ))}
      </div>
    </main>
  );
}
