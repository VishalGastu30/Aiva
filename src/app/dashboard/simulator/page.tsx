"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Beaker, ArrowRight, RotateCcw } from "lucide-react";
import { useHealthStore } from "@/store/useHealthStore";

export default function SimulatorPage() {
  const { overallScore, weight, exercise, smoking, sleep, stress } = useHealthStore();
  const baseScore = overallScore ?? 50;

  const SCENARIOS = [
    { label: "Lose 5kg", metric: "weight", current: `${weight}kg`, simulated: `${weight - 5}kg`, riskDelta: -8 },
    { label: "Exercise 4x/week", metric: "exercise", current: exercise, simulated: "3-4x/week", riskDelta: exercise === "Daily" || exercise === "3-4x/week" ? -2 : -15 },
    { label: "Quit Smoking", metric: "smoking", current: smoking, simulated: "Never", riskDelta: smoking === "Never" ? 0 : smoking === "Daily Smoker" ? -12 : -5 },
    { label: "Sleep 8 Hours", metric: "sleep", current: `${sleep}h`, simulated: "8h", riskDelta: sleep >= 7.5 ? -1 : -7 },
    { label: "Reduce Stress", metric: "stress", current: `${stress}/10`, simulated: "3/10", riskDelta: stress <= 3 ? 0 : -10 },
  ];

  const [activeScenarios, setActiveScenarios] = useState<string[]>([]);
  
  const toggleScenario = (label: string) => {
    setActiveScenarios(prev => 
      prev.includes(label) ? prev.filter(s => s !== label) : [...prev, label]
    );
  };

  const totalDelta = SCENARIOS.filter(s => activeScenarios.includes(s.label)).reduce((sum, s) => sum + s.riskDelta, 0);
  const projectedScore = Math.min(100, Math.max(0, baseScore - totalDelta));

  return (
    <main className="pt-28 pb-40 px-6 max-w-screen-lg mx-auto relative z-10">
      <header className="mb-12">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <Beaker className="text-primary w-7 h-7" />
            <h1 className="text-4xl font-heading font-bold">What-If Simulator</h1>
          </div>
          <p className="text-muted-foreground max-w-xl">Toggle lifestyle changes to see how they affect your projected Vitreous Index in real-time.</p>
        </motion.div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {SCENARIOS.map((s, i) => (
            <motion.button
              key={s.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => toggleScenario(s.label)}
              className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between ${
                activeScenarios.includes(s.label)
                  ? "bg-primary/10 border-primary/50 shadow-[0_0_15px_rgba(255,106,42,0.15)]"
                  : "bg-card border-border/50 hover:border-border"
              }`}
            >
              <div>
                <h3 className="font-heading font-bold text-lg">{s.label}</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {s.current} <ArrowRight className="inline w-3 h-3 mx-1" /> {s.simulated}
                </p>
              </div>
              <span className={`text-xl font-heading font-bold ${activeScenarios.includes(s.label) ? "text-emerald-400" : "text-muted-foreground"}`}>
                {s.riskDelta > 0 ? "+" : ""}{s.riskDelta}
              </span>
            </motion.button>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-2xl p-8 border border-border/50 shadow-xl flex flex-col items-center justify-center sticky top-32"
        >
          <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6">Projected Index</h3>
          <div className="relative w-40 h-40 flex items-center justify-center mb-6">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-primary/10 rounded-full blur-[30px]"
            />
            <span
              className="font-heading font-bold text-6xl tracking-[-0.04em] z-10"
              style={{ color: projectedScore >= baseScore ? "#39ff6e" : "#ffb59a", textShadow: `0 0 30px ${projectedScore >= baseScore ? "#39ff6e40" : "#ffb59a40"}` }}
            >
              {projectedScore}
            </span>
          </div>
          
          {totalDelta !== 0 && (
            <p className="text-emerald-400 font-bold text-lg">
              {totalDelta > 0 ? "+" : ""}{-totalDelta} points
            </p>
          )}
          <p className="text-xs text-muted-foreground mt-2 text-center">
            {activeScenarios.length === 0 ? "Toggle scenarios to simulate" : `${activeScenarios.length} change${activeScenarios.length > 1 ? "s" : ""} applied`}
          </p>

          {activeScenarios.length > 0 && (
            <button
              onClick={() => setActiveScenarios([])}
              className="mt-6 text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3 h-3" /> Reset All
            </button>
          )}
        </motion.div>
      </div>
    </main>
  );
}
