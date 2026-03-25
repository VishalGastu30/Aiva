"use client";

import { motion } from "framer-motion";
import { Activity, ShieldCheck, TrendingUp, Sparkles } from "lucide-react";

export function BentoGrid() {
  return (
    <div className="lg:col-span-5 grid grid-cols-2 gap-6 relative mt-12 lg:mt-0">
      
      {/* BMI Insight Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
        className="col-span-1 bg-popover/70 backdrop-blur-xl p-6 rounded-2xl border border-muted-foreground/10 shadow-2xl self-end"
      >
        <div className="w-10 h-10 rounded-xl bg-[#ff6a2a]/20 flex items-center justify-center mb-4">
          <Activity className="w-5 h-5 text-[#ff6a2a]" />
        </div>
        <h3 className="font-heading font-bold text-foreground mb-2">BMI Insight</h3>
        <p className="text-xs text-muted-foreground leading-relaxed">Composition analysis showing optimal muscle-to-fat ratio for age group.</p>
      </motion.div>

      {/* Lifestyle Risk Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
        className="col-span-1 bg-popover/70 backdrop-blur-xl p-6 rounded-2xl border border-muted-foreground/10 shadow-2xl"
      >
        <div className="w-10 h-10 rounded-xl bg-[#a22d02]/20 flex items-center justify-center mb-4">
          <ShieldCheck className="w-5 h-5 text-[#ffb59f]" />
        </div>
        <h3 className="font-heading font-bold text-foreground mb-2">Lifestyle Risk</h3>
        <p className="text-xs text-muted-foreground leading-relaxed">Environmental factor mapping reveals subtle stressors in your routine.</p>
        <div className="mt-4 h-1 w-full bg-card rounded-full overflow-hidden">
          <div className="h-full bg-secondary-foreground w-2/3"></div>
        </div>
      </motion.div>

      {/* Trend Prediction Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
        className="col-span-2 bg-popover/70 backdrop-blur-xl p-8 rounded-2xl border border-muted-foreground/10 shadow-2xl relative overflow-hidden"
      >
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="font-heading font-bold text-foreground text-xl">Trend Prediction</h3>
            <p className="text-sm text-muted-foreground">Future outlook based on metabolic velocity</p>
          </div>
          <TrendingUp className="w-8 h-8 text-[#ff6a2a]" />
        </div>
        <div className="h-32 flex items-end gap-2 px-2">
          {/* Mock Chart Bars */}
          <div className="flex-1 bg-accent rounded-t-[4px] h-[40%]" />
          <div className="flex-1 bg-accent rounded-t-[4px] h-[60%]" />
          <div className="flex-1 bg-accent rounded-t-[4px] h-[55%]" />
          <div className="flex-1 bg-[#ff6a2a]/40 rounded-t-[4px] h-[85%] animate-pulse" />
          <div className="flex-1 bg-[#ff6a2a] rounded-t-[4px] h-[100%]" />
        </div>
      </motion.div>

      {/* Doctor Summary Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
        className="col-span-2 bg-gradient-to-br from-popover to-accent p-6 rounded-2xl border border-muted-foreground/20 shadow-2xl"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full border-2 border-[#ff6a2a]/30 bg-muted flex items-center justify-center">
             <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-foreground">Doctor Summary</h3>
            <p className="text-xs text-[#ff6a2a] font-medium">Verified AI Protocol</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground italic leading-relaxed">
          &quot;Your recent biometric shifts suggest a focus on restorative sleep cycles. Analysis indicates a 14% improvement in resting heart rate variability.&quot;
        </p>
      </motion.div>

    </div>
  );
}
