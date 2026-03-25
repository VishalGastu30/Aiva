"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ClipboardCheck, Sparkles, Activity, ShieldAlert, Zap, Moon, BrainCircuit } from "lucide-react";
import { ProgressNav } from "@/components/onboarding/progress-nav";
import { useHealthStore } from "@/store/useHealthStore";

export default function ReviewPage() {
  const router = useRouter();
  const store = useHealthStore();

  const bmi = store.weight / ((store.height / 100) ** 2);
  const stressLabel = store.stress <= 2 ? 'Zen' : store.stress <= 5 ? 'Moderate' : store.stress <= 7 ? 'High' : 'Peak';

  const handleStartAnalysis = () => {
    router.push("/loading");
  };

  const handleEdit = (path: string) => {
    router.push(path);
  };

  return (
    <>
      <ProgressNav step={6} title="Final Review" totalSteps={6} />

      <main className="pt-32 pb-40 px-6 max-w-4xl mx-auto relative z-10 min-h-screen">
        <header className="mb-12 text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-primary font-medium tracking-widest uppercase text-xs mb-4 inline-block">Pre-Analysis Summary</span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-foreground mb-4">Ready for the Hearth</h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">Confirm your biological footprint. Vitreous AI will correlate over 140 parameters based on this baseline.</p>
          </motion.div>
        </header>

        <div className="space-y-6">
          
          {/* Mission & Body */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.section 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl p-6 border border-border/50 shadow-xl"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <ClipboardCheck className="text-primary w-5 h-5" />
                  <h3 className="font-heading font-bold">Mission Goal</h3>
                </div>
                <button onClick={() => handleEdit('/onboarding/goal')} className="text-xs text-muted-foreground hover:text-primary uppercase tracking-widest font-bold">Edit</button>
              </div>
              <p className="text-xl font-medium text-foreground">{store.goal || 'Check my risks'}</p>
              <p className="text-sm text-muted-foreground mt-2">Focusing on assessment and risk detection.</p>
            </motion.section>

            <motion.section 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              className="bg-card rounded-2xl p-6 border border-border/50 shadow-xl"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <Activity className="text-primary w-5 h-5" />
                  <h3 className="font-heading font-bold">Body Baseline</h3>
                </div>
                <button onClick={() => handleEdit('/onboarding/body')} className="text-xs text-muted-foreground hover:text-primary uppercase tracking-widest font-bold">Edit</button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Height</p>
                  <p className="font-bold">{store.height}cm</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Weight</p>
                  <p className="font-bold">{store.weight}kg</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Age</p>
                  <p className="font-bold">{store.age}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Waist</p>
                  <p className="font-bold">{store.waist}cm</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">BMI</p>
                  <p className="font-bold text-primary">{bmi.toFixed(1)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Resting HR</p>
                  <p className="font-bold text-primary">{store.restingHr} BPM</p>
                </div>
              </div>
            </motion.section>
          </div>

          {/* Lifestyle Summarized */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl p-6 border border-border/50 shadow-xl"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <Zap className="text-primary w-5 h-5" />
                <h3 className="font-heading font-bold">Lifestyle Matrix</h3>
              </div>
              <button onClick={() => handleEdit('/onboarding/lifestyle')} className="text-xs text-muted-foreground hover:text-primary uppercase tracking-widest font-bold">Edit</button>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <div className="px-4 py-2 bg-muted rounded-full flex items-center gap-2 text-sm font-medium">
                <Moon className="w-4 h-4 text-foreground" /> {store.sleep}h Sleep
              </div>
              <div className={`px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold ${store.water === 'Under 1L' ? 'bg-[#3a0a00]/30 text-[#ffbeac] border border-[#a22d02]/30' : 'bg-muted text-foreground'}`}>
                💧 Water: {store.water}
              </div>
              <div className="px-4 py-2 bg-muted rounded-full flex items-center gap-2 text-sm font-medium">
                🏋️ Exercise: {store.exercise}
              </div>
              <div className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full flex items-center gap-2 text-sm font-medium">
                Stress: {stressLabel}
              </div>
              <div className="px-4 py-2 bg-muted rounded-full flex items-center gap-2 text-sm font-medium">
                🚬 Smoking: {store.smoking}
              </div>
              <div className="px-4 py-2 bg-muted rounded-full flex items-center gap-2 text-sm font-medium">
                🍺 Alcohol: {store.alcohol}
              </div>
            </div>
          </motion.section>

          {/* Risks & Signals */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="bg-card rounded-2xl p-6 border border-destructive/30 shadow-[0_0_20px_rgba(255,0,0,0.05)] relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-destructive" />
            <div className="flex justify-between items-center mb-6 pl-4">
              <div className="flex items-center gap-2">
                <ShieldAlert className="text-destructive w-5 h-5" />
                <h3 className="font-heading font-bold text-destructive-foreground">Identified Risks & Signals</h3>
              </div>
              <button onClick={() => handleEdit('/onboarding/risk')} className="text-xs text-muted-foreground hover:text-destructive uppercase tracking-widest font-bold">Edit</button>
            </div>
            
            <div className="pl-4 space-y-4">
              {store.familyHistory.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">Family History</p>
                  <div className="flex gap-2 flex-wrap">
                    {store.familyHistory.map(fh => (
                      <span key={fh} className="px-3 py-1 bg-destructive/20 text-destructive-foreground font-medium text-xs rounded-md">{fh}</span>
                    ))}
                  </div>
                </div>
              )}
              {store.currentConditions.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">Current Conditions</p>
                  <div className="flex gap-2 flex-wrap">
                    {store.currentConditions.map(cc => (
                      <span key={cc} className="px-3 py-1 bg-muted text-foreground font-medium text-xs rounded-md">{cc}</span>
                    ))}
                  </div>
                </div>
              )}
              {store.familyHistory.length === 0 && store.currentConditions.length === 0 && (
                <p className="text-sm text-muted-foreground italic">No specific risks or conditions flagged.</p>
              )}
            </div>
          </motion.section>
        </div>
      </main>

      {/* Floating Bottom Bar */}
      <motion.div 
        initial={{ y: 100 }} animate={{ y: 0 }} transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
        className="fixed bottom-0 left-0 w-full z-50 p-6 pointer-events-none"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-between gap-6 p-6 bg-[#1d1b19]/90 border border-primary/30 rounded-3xl backdrop-blur-xl shadow-[0_-10px_40px_rgba(0,0,0,0.5)] pointer-events-auto">
          <div className="flex flex-col items-center text-center gap-2 mb-2">
            <BrainCircuit className="text-primary w-8 h-8 animate-pulse shadow-[0_0_15px_rgba(255,106,42,0.5)] rounded-full" />
            <p className="text-sm font-bold text-foreground">Models Initialized</p>
            <p className="text-xs text-muted-foreground max-w-sm">Qwen2.5 and MiniLM are locked onto your profile matrix. Ready to compute dimensional health vectors.</p>
          </div>
          <button 
            onClick={handleStartAnalysis}
            className="w-full sm:w-80 px-8 py-5 rounded-2xl bg-gradient-to-r from-primary to-[#ff6a2a] text-[#380d00] text-lg font-heading font-bold shadow-[0_15px_30px_rgba(255,106,42,0.4)] hover:shadow-[0_20px_40px_rgba(255,106,42,0.6)] hover:scale-[1.03] active:scale-[0.98] transition-all flex justify-center items-center gap-3"
          >
            <Sparkles className="w-5 h-5" />
            Commence Analysis
          </button>
        </div>
      </motion.div>
    </>
  );
}
