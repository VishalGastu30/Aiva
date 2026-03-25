"use client";

import { motion } from "framer-motion";

interface ProgressNavProps {
  step: number;
  title: string;
  totalSteps?: number;
}

export function ProgressNav({ step, title, totalSteps = 6 }: ProgressNavProps) {
  const progressPercent = (step / totalSteps) * 100;

  return (
    <nav className="fixed top-0 w-full z-50 px-8 py-10">
      <div className="max-w-screen-xl mx-auto flex flex-col items-center gap-6">
        <div className="w-full max-w-md h-[2px] bg-muted rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-[#ff6a2a] to-[#a22d02] shadow-[0_0_10px_#ff6a2a]" 
          />
        </div>
        <div className="flex items-center gap-3">
          <span className="font-heading text-xs font-bold tracking-[0.2em] text-primary uppercase">
            Step 0{step}
          </span>
          <span className="w-1 h-1 rounded-full bg-muted-foreground"></span>
          <span className="font-sans text-xs font-medium text-muted-foreground uppercase tracking-widest">
            {title}
          </span>
        </div>
      </div>
    </nav>
  );
}
