"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useHealthStore } from "@/store/useHealthStore";

export default function TrajectoryPage() {
  const { overallScore, results } = useHealthStore();
  const score = overallScore ?? 50;

  // Project trajectory based on current score
  const TRAJECTORY_DATA = [
    { year: "Now", score },
    { year: "+2yr", score: Math.min(100, Math.round(score + (score >= 70 ? 2 : -2))) },
    { year: "+5yr", score: Math.min(100, Math.round(score + (score >= 70 ? -2 : -6))) },
    { year: "+10yr", score: Math.min(100, Math.round(score + (score >= 70 ? -6 : -12))) },
  ];

  // Derive projections from actual risk results
  const PROJECTIONS = results ? [
    { 
      metric: "Cardiovascular Health", 
      trend: (results.heart?.riskPercent ?? 0) < 30 ? "up" : "down",
      change: (results.heart?.riskPercent ?? 0) < 30 ? `+${30 - (results.heart?.riskPercent ?? 0)}%` : `-${(results.heart?.riskPercent ?? 0) - 30}%`,
      note: (results.heart?.riskPercent ?? 0) < 30 ? "If exercise maintained" : "Needs lifestyle adjustment"
    },
    { 
      metric: "Metabolic Risk", 
      trend: (results.diabetes?.riskPercent ?? 0) < 40 ? "up" : "down",
      change: (results.diabetes?.riskPercent ?? 0) < 40 ? `+${40 - (results.diabetes?.riskPercent ?? 0)}%` : `-${(results.diabetes?.riskPercent ?? 0) - 40}%`,
      note: (results.diabetes?.riskPercent ?? 0) < 40 ? "If diet maintained" : "Diet improvement needed"
    },
    { 
      metric: "Mental Wellness", 
      trend: (results.anxiety?.riskPercent ?? 0) < 30 ? "up" : (results.anxiety?.riskPercent ?? 0) < 50 ? "stable" : "down",
      change: `${(results.anxiety?.riskPercent ?? 0) < 30 ? '+' : '-'}${Math.abs(50 - (results.anxiety?.riskPercent ?? 0))}%`,
      note: "Current trajectory"
    },
    { 
      metric: "Liver Health", 
      trend: (results.liver?.riskPercent ?? 0) < 30 ? "up" : "down",
      change: (results.liver?.riskPercent ?? 0) < 30 ? `+${30 - (results.liver?.riskPercent ?? 0)}%` : `-${(results.liver?.riskPercent ?? 0) - 30}%`,
      note: "Based on current habits"
    },
  ] : [];

  const maxScore = Math.max(...TRAJECTORY_DATA.map(d => d.score), 1);

  return (
    <main className="pt-28 pb-40 px-6 max-w-screen-lg mx-auto relative z-10">
      <header className="mb-12">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 inline-block">Predictive Modeling</span>
          <h1 className="text-4xl font-heading font-bold">10-Year Health Trajectory</h1>
          <p className="text-muted-foreground mt-2 max-w-lg">Projected health index based on current lifestyle patterns and risk factors.</p>
        </motion.div>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="bg-card rounded-2xl p-8 border border-border/50 shadow-xl mb-8"
      >
        <h2 className="font-heading font-bold mb-8">Vitreous Index Over Time</h2>
        <div className="flex items-end justify-around gap-4 h-48">
          {TRAJECTORY_DATA.map((d, i) => (
            <div key={d.year} className="flex flex-col items-center gap-2 flex-1">
              <span className="text-sm font-bold text-foreground">{d.score}</span>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(d.score / maxScore) * 100}%` }}
                transition={{ delay: i * 0.15 + 0.3, duration: 0.5 }}
                className="w-full max-w-[60px] rounded-t-lg bg-gradient-to-t from-primary/80 to-primary"
                style={{ boxShadow: "0 0 20px rgba(255,106,42,0.2)" }}
              />
              <span className="text-xs text-muted-foreground font-bold">{d.year}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PROJECTIONS.map((p, i) => (
          <motion.div
            key={p.metric}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 + 0.4 }}
            className="bg-card rounded-2xl p-6 border border-border/50 shadow-xl"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-heading font-bold text-sm">{p.metric}</h3>
              {p.trend === "up" && <TrendingUp className="w-5 h-5 text-emerald-400" />}
              {p.trend === "down" && <TrendingDown className="w-5 h-5 text-destructive" />}
              {p.trend === "stable" && <Minus className="w-5 h-5 text-muted-foreground" />}
            </div>
            <p className="text-2xl font-heading font-bold" style={{ color: p.trend === "up" ? "#39ff6e" : p.trend === "down" ? "#ff3b3b" : "#a98a7f" }}>
              {p.change}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{p.note}</p>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
