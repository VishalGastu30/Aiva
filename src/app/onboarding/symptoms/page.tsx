"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Plus, X, ArrowRight, ShieldAlert } from "lucide-react";
import { ProgressNav } from "@/components/onboarding/progress-nav";
import { useHealthStore } from "@/store/useHealthStore";

const COMMON_SYMPTOMS = [
  "Fatigue", "Headache", "Brain Fog", "Joint Pain", 
  "Insomnia", "Anxiety", "Digestive Issues", "Shortness of Breath"
];

export default function SymptomsPage() {
  const router = useRouter();
  const { symptoms, setField } = useHealthStore();
  const [currentInput, setCurrentInput] = useState("");

  const handleAddSymptom = (s: string) => {
    if (s.trim() && !symptoms.includes(s.trim())) {
      setField("symptoms", [...symptoms, s.trim()]);
    }
    setCurrentInput("");
  };

  const handleRemove = (s: string) => {
    setField("symptoms", symptoms.filter((item: string) => item !== s));
  };

  const handleContinue = () => {
    router.push("/onboarding/body");
  };

  return (
    <>
      <ProgressNav step={1.5} title="Symptom Mapping" totalSteps={6} />

      <main className="pt-32 pb-40 px-6 max-w-4xl mx-auto relative z-10 min-h-screen">
        <header className="mb-12">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-[#a22d02] font-bold tracking-widest uppercase text-xs mb-4 inline-block bg-[#a22d02]/10 px-3 py-1 rounded-full">Focused Mission Node</span>
            <div className="flex items-center gap-3 mb-2">
              <Activity className="text-primary w-8 h-8" />
              <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-foreground">Symptom Mapper</h1>
            </div>
            <p className="text-muted-foreground text-lg max-w-xl">Catalog any active physiological abnormalities. The intelligence engine will weigh these heavily during correlation.</p>
          </motion.div>
        </header>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-card rounded-3xl p-8 border border-border/50 shadow-xl"
        >
          <div className="relative mb-8">
            <input 
              type="text" 
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSymptom(currentInput);
                }
              }}
              placeholder="Type a symptom and press enter..."
              className="w-full bg-[#1d1b19] border border-[#5a4138]/50 rounded-2xl px-6 py-5 text-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-inner"
            />
            <button 
              onClick={() => handleAddSymptom(currentInput)}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary/20 hover:bg-primary text-primary hover:text-[#380d00] p-2 rounded-xl transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <div className="mb-10">
            <p className="text-xs font-bold text-muted-foreground tracking-widest uppercase mb-4">Active Catalog</p>
            {symptoms.length === 0 ? (
              <div className="py-8 text-center border-2 border-dashed border-[#5a4138]/30 rounded-2xl">
                <ShieldAlert className="w-8 h-8 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="text-muted-foreground text-sm font-medium">No active symptoms mapped.</p>
              </div>
            ) : (
              <div className="flex flex-wrap gap-3">
                <AnimatePresence>
                  {symptoms.map((s: string) => (
                    <motion.div 
                      key={s}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="group bg-[#ff6a2a]/10 border border-[#ff6a2a]/30 pl-4 pr-1 py-1.5 rounded-full flex items-center gap-2"
                    >
                      <span className="text-[#e8e1dd] text-sm font-bold">{s}</span>
                      <button 
                        onClick={() => handleRemove(s)}
                        className="p-1.5 rounded-full hover:bg-[#a22d02]/20 text-[#ff6a2a] transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>

          <div>
            <p className="text-xs font-bold text-muted-foreground tracking-widest uppercase mb-4">Common Indicators</p>
            <div className="flex flex-wrap gap-2">
              {COMMON_SYMPTOMS.map(s => {
                const isActive = symptoms.includes(s);
                return (
                  <button
                    key={s}
                    onClick={() => handleAddSymptom(s)}
                    disabled={isActive}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${isActive ? 'bg-muted text-muted-foreground/50 border border-transparent cursor-not-allowed' : 'bg-[#151311] border border-[#5a4138] text-[#a98a7f] hover:border-[#ffb59a] hover:text-[#ffb59a]'}`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <div className="mt-12 flex justify-end">
          <button 
            onClick={handleContinue}
            className="px-10 py-5 bg-gradient-to-r from-primary to-[#a22d02] text-[#380d00] font-heading font-bold tracking-wide rounded-2xl shadow-[0_15px_30px_rgba(255,106,42,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3 group"
          >
            Continue to Baseline
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </main>
    </>
  );
}
