"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ArrowRight, ShieldAlert, Check } from "lucide-react";
import { ProgressNav } from "@/components/onboarding/progress-nav";
import { useHealthStore } from "@/store/useHealthStore";

const HABIT_AREAS = [
  { id: "sleep", label: "Sleep Optimization", icon: "🌙", desc: "Regulate circadian rhythms and deep sleep cycles." },
  { id: "diet", label: "Nutritional Integrity", icon: "🥗", desc: "Eliminate processed inflammatories and stabilize glucose." },
  { id: "movement", label: "Kinetic Activity", icon: "🏃", desc: "Increase cardiovascular load and baseline mobility." },
  { id: "stress", label: "Cortisol Management", icon: "🧘", desc: "Down-regulate nervous system via active recovery." },
  { id: "hydration", label: "Cellular Hydration", icon: "💧", desc: "Maintain optimal fluid matrix for metabolic throughput." },
  { id: "screentime", label: "Digital Fasting", icon: "📱", desc: "Reduce blue light exposure and dopamine fatigue." }
];

export default function HabitsPage() {
  const router = useRouter();
  const { setField } = useHealthStore();
  // We use local state before committing to global store
  const [selectedHabits, setSelectedHabits] = useState<string[]>([]);

  const toggleHabit = (id: string) => {
    if (selectedHabits.includes(id)) {
      setSelectedHabits(selectedHabits.filter(h => h !== id));
    } else {
      setSelectedHabits([...selectedHabits, id]);
    }
  };

  const handleContinue = () => {
    setField("targetHabits", selectedHabits);
    router.push("/onboarding/body");
  };

  return (
    <>
      <ProgressNav step={1.5} title="Habit Targeting" totalSteps={6} />

      <main className="pt-32 pb-40 px-6 max-w-5xl mx-auto relative z-10 min-h-screen">
        <header className="mb-12">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-[#ff6a2a] font-bold tracking-widest uppercase text-xs mb-4 inline-block bg-[#ff6a2a]/10 px-3 py-1 rounded-full">Focused Mission Node</span>
            <div className="flex items-center gap-3 mb-2">
              <Zap className="text-primary w-8 h-8" />
              <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-foreground">Behavioral Targets</h1>
            </div>
            <p className="text-muted-foreground text-lg max-w-xl">Identify the specific physiological workflows you intend to optimize. The engine will prioritize these metrics in your final clinical summary.</p>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {HABIT_AREAS.map((habit, index) => {
            const isSelected = selectedHabits.includes(habit.id);
            return (
              <motion.div
                key={habit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                onClick={() => toggleHabit(habit.id)}
                className={`cursor-pointer p-6 rounded-3xl border transition-all duration-300 relative overflow-hidden group ${isSelected ? 'bg-primary/10 border-primary shadow-[0_0_20px_rgba(255,106,42,0.15)]' : 'bg-card border-border/50 hover:border-primary/50 hover:bg-[#221f1d]'}`}
              >
                {isSelected && (
                  <div className="absolute top-4 right-4 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(255,106,42,0.5)]">
                    <Check className="text-[#380d00] w-4 h-4 font-bold" />
                  </div>
                )}
                
                <div className="text-3xl mb-4 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all">{habit.icon}</div>
                <h3 className={`font-heading font-bold text-lg mb-2 transition-colors ${isSelected ? 'text-primary' : 'text-[#e8e1dd]'}`}>{habit.label}</h3>
                <p className="text-[#a98a7f] text-sm leading-relaxed">{habit.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-[#5a4138]/30 pt-8"
        >
          {selectedHabits.length === 0 ? (
            <div className="flex items-center gap-2 text-muted-foreground/60 text-sm">
              <ShieldAlert className="w-4 h-4" />
              <span>Select at least one behavioral target to commence</span>
            </div>
          ) : (
            <div className="text-[#ffb59a] font-bold text-sm uppercase tracking-widest">
              {selectedHabits.length} Targets Locked
            </div>
          )}

          <button 
            onClick={handleContinue}
            disabled={selectedHabits.length === 0}
            className={`px-10 py-5 rounded-2xl font-heading font-bold tracking-wide transition-all flex items-center gap-3 group ${selectedHabits.length > 0 ? 'bg-gradient-to-r from-primary to-[#a22d02] text-[#380d00] shadow-[0_15px_30px_rgba(255,106,42,0.3)] hover:scale-[1.02] active:scale-[0.98]' : 'bg-muted text-muted-foreground opacity-50 cursor-not-allowed'}`}
          >
            Establish Baselines
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </main>
    </>
  );
}
