"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function HeroSection() {
  const router = useRouter();
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="lg:col-span-7 flex flex-col justify-center space-y-10 py-12 lg:py-24"
    >
      <div className="space-y-4">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="px-4 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-xs font-medium uppercase tracking-[0.2em]"
        >
          Next-Gen Intelligence
        </motion.span>
        <h1 className="font-heading text-5xl lg:text-8xl font-bold tracking-tighter leading-[1.05]">
          <span className="bg-gradient-to-br from-primary to-[#ff6a2a] bg-clip-text text-transparent">
            AI Health Analyzer
          </span>
        </h1>
        <p className="font-sans text-xl lg:text-2xl text-muted-foreground max-w-xl font-light leading-relaxed">
          Analyzes patterns, explains factors, and delivers <span className="text-primary font-medium italic">personalized guidance</span> tailored to your unique biological signature.
        </p>
      </div>
      
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <Button 
          onClick={() => router.push('/onboarding/goal')}
          size="lg" 
          className="w-full sm:w-auto px-10 py-8 bg-[#ff6a2a] text-[#380d00] font-heading font-bold text-lg rounded-2xl shadow-[0_0_30px_rgba(255,106,42,0.25)] hover:bg-[#ff6a2a]/90 hover:shadow-[0_0_40px_rgba(255,106,42,0.4)] hover:scale-[1.02] active:scale-95 transition-all duration-300"
        >
          Start Health Check
        </Button>
        <Button 
          variant="outline" 
          size="lg" 
          className="w-full sm:w-auto px-10 py-8 bg-transparent border-muted-foreground/30 text-foreground font-heading font-bold text-lg rounded-2xl hover:bg-card transition-all duration-300"
        >
          View Sample Report
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-muted-foreground/10">
        {[ 
          { label: "Accuracy", value: "99.2%" },
          { label: "Parameters", value: "140+" },
          { label: "Response", value: "<2s" },
          { label: "Encryption", value: "AES-256" }
        ].map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + (i * 0.1), duration: 0.5 }}
            className="space-y-1"
          >
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{stat.label}</span>
            <div className="text-2xl font-heading font-bold text-primary">{stat.value}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
