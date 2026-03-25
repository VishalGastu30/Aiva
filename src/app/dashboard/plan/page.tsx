"use client";

import { motion } from "framer-motion";
import { Zap, AlertTriangle, Stethoscope, Dumbbell, Droplets, Moon, Brain } from "lucide-react";
import { useHealthStore } from "@/store/useHealthStore";

export default function ActionPlanPage() {
  const { results, sleep, exercise, stress, smoking, water } = useHealthStore();

  // Build urgent actions from actual risk results
  const urgentActions: { icon: any; title: string; desc: string; color: string }[] = [];
  
  if (smoking !== "Never") {
    urgentActions.push({ icon: AlertTriangle, title: "REDUCE RISK", desc: "Quit smoking immediately", color: "text-destructive" });
  }
  if (exercise === "Rarely/Never" || exercise === "1–2x/week") {
    urgentActions.push({ icon: Dumbbell, title: "REDUCE RISK", desc: `Increase exercise frequency (currently ${exercise})`, color: "text-destructive" });
  }
  if (stress >= 7) {
    urgentActions.push({ icon: Brain, title: "REDUCE RISK", desc: `Manage stress levels (currently ${stress}/10)`, color: "text-[#c9a84c]" });
  }
  if (sleep < 7) {
    urgentActions.push({ icon: Moon, title: "REDUCE RISK", desc: `Improve sleep duration (currently ${sleep}h, target 7-8h)`, color: "text-[#c9a84c]" });
  }

  // Build recommendations from actual data
  const recommendations = [
    { icon: Stethoscope, title: "MEDICAL", desc: "Book a complete health checkup with blood panel" },
    { icon: Dumbbell, title: "EXERCISE", desc: "Exercise 30 minutes daily, mix cardio and strength" },
    { icon: Droplets, title: "HYDRATION", desc: water === "Under 1L" ? "Increase water intake to 2-3 liters daily" : "Maintain current hydration levels (2+ liters)" },
    { icon: Moon, title: "SLEEP", desc: sleep >= 7 ? "Continue maintaining 7-8 hours of quality sleep" : "Improve sleep to 7-8 hours nightly" },
    { icon: Brain, title: "WELLNESS", desc: stress >= 5 ? "Start daily stress management — meditation or journaling" : "Continue current stress management routine" },
  ];

  return (
    <main className="pt-28 pb-40 px-6 max-w-screen-lg mx-auto relative z-10">
      <header className="mb-12">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <Zap className="text-primary w-7 h-7" />
            <h1 className="text-4xl font-heading font-bold">Personalized Action Plan</h1>
          </div>
          <p className="text-muted-foreground max-w-xl">Targeted lifestyle corrections mapped from your risk profile. Sorted by impact priority.</p>
        </motion.div>
      </header>

      {/* Urgent Actions */}
      {urgentActions.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs font-bold uppercase tracking-widest text-destructive mb-4">Immediate Corrections</h2>
          <div className="space-y-3">
            {urgentActions.map((a, i) => (
              <motion.div
                key={a.desc}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-destructive/5 border border-destructive/20 rounded-2xl p-5 flex items-center gap-4"
              >
                <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center shrink-0">
                  <a.icon className={`w-5 h-5 ${a.color}`} />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-destructive">{a.title}</span>
                  <p className="font-medium text-sm">{a.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {urgentActions.length === 0 && (
        <div className="mb-10 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 text-center">
          <p className="text-emerald-400 font-bold">No urgent corrections needed. Your lifestyle parameters are within healthy ranges.</p>
        </div>
      )}

      {/* Positive Recommendations */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-4">Build These Habits</h2>
        <div className="space-y-3">
          {recommendations.map((r, i) => (
            <motion.div
              key={r.desc}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 + 0.3 }}
              className="bg-card border border-border/50 rounded-2xl p-5 flex items-center gap-4"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                <r.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{r.title}</span>
                <p className="font-medium text-sm">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
