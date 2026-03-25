"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { BrainCircuit, DatabaseZap, CheckCircle2 } from "lucide-react";
import { useHealthStore } from "@/store/useHealthStore";

const LOADING_STEPS = [
  "Aggregating biometric telemetry...",
  "Cross-referencing lineage vectors...",
  "Running deterministic risk algorithms...",
  "Initializing Qwen2.5 Medical Context...",
  "Generating dimensional embeddings...",
  "Synthesizing Doctor Summary..."
];

export default function LoadingAnalysisPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const runAnalysis = useHealthStore(s => s.runAnalysis);
  const isAnalyzing = useHealthStore(s => s.isAnalyzing);
  const results = useHealthStore(s => s.results);

  // Kick off the ML engine on mount
  useEffect(() => {
    runAnalysis();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Animate loading steps
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < LOADING_STEPS.length - 1) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  // Navigate to dashboard once analysis is done AND animation is complete
  useEffect(() => {
    if (results && currentStep >= LOADING_STEPS.length - 1) {
      const timer = setTimeout(() => router.push("/dashboard"), 800);
      return () => clearTimeout(timer);
    }
  }, [results, currentStep, router]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full pointer-events-none animate-pulse duration-1000" />
      
      <div className="max-w-md w-full relative z-10 flex flex-col items-center">
        <div className="relative mb-12 flex items-center justify-center">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.7, 0.3] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="absolute inset-0 bg-primary/20 rounded-full blur-[40px]" 
          />
          <div className="w-32 h-32 rounded-full border border-primary/30 flex items-center justify-center relative bg-background/50 backdrop-blur-sm shadow-[0_0_30px_rgba(255,106,42,0.2)]">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              className="absolute inset-0 border-t-2 border-primary rounded-full"
            />
            <BrainCircuit className="w-12 h-12 text-primary" />
          </div>
        </div>

        <h1 className="text-3xl font-heading font-bold text-foreground mb-4 text-center">Processing Vitreous Core</h1>
        
        <div className="w-full bg-muted rounded-full h-1.5 mb-8 overflow-hidden">
          <motion.div 
            initial={{ width: "0%" }}
            animate={{ width: `${(currentStep / (LOADING_STEPS.length - 1)) * 100}%` }}
            className="bg-primary h-full shadow-[0_0_15px_rgba(255,106,42,0.6)]"
          />
        </div>

        <div className="space-y-4 w-full">
          <AnimatePresence mode="popLayout">
            {LOADING_STEPS.map((step, index) => {
              if (index > currentStep) return null;
              const isFinished = index < currentStep;
              const isCurrent = index === currentStep;

              return (
                <motion.div 
                  key={step}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`flex items-center gap-3 p-3 rounded-lg border ${isCurrent ? 'bg-primary/10 border-primary/30' : 'bg-transparent border-transparent'}`}
                >
                  {isFinished ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <DatabaseZap className="w-5 h-5 text-primary shrink-0 animate-pulse" />
                  )}
                  <span className={`text-sm font-medium ${isFinished ? 'text-muted-foreground' : 'text-foreground'}`}>
                    {step}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
