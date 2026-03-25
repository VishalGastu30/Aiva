"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ClipboardList, Activity, HeartPulse, Zap, ArrowRight } from "lucide-react";
import { ProgressNav } from "@/components/onboarding/progress-nav";
import { useHealthStore } from "@/store/useHealthStore";

const GOALS = [
  {
    id: "risks",
    title: "Check my risks",
    description: "Proactive assessment using advanced biometric profiling to identify potential health vulnerabilities early.",
    icon: ClipboardList,
  },
  {
    id: "symptoms",
    title: "Understand symptoms",
    description: "Decode physiological signals into actionable insights using our proprietary AI analysis engine.",
    icon: Activity,
  },
  {
    id: "track",
    title: "Track my health",
    description: "Continuous longitudinal observation of vital markers to maintain a high-resolution map of your wellbeing.",
    icon: HeartPulse,
  },
  {
    id: "habits",
    title: "Improve my habits",
    description: "Optimizing daily routines through behavioral science and precision lifestyle interventions.",
    icon: Zap,
  }
];

export default function GoalSelectionPage() {
  const router = useRouter();
  const setField = useHealthStore(s => s.setField);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedGoal) {
      setField('goal', selectedGoal);
      if (selectedGoal === "symptoms") router.push("/onboarding/symptoms");
      else if (selectedGoal === "habits") router.push("/onboarding/habits");
      else router.push("/onboarding/body");
    }
  };

  return (
    <>
      <ProgressNav step={1} title="Purpose Selection" />
      
      <main className="relative pt-40 pb-20 px-6 z-10">
        <section className="max-w-screen-xl mx-auto">
          {/* Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20 space-y-4"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold tracking-tighter text-foreground">
              Define your <span className="text-primary italic">mission.</span>
            </h1>
            <p className="font-sans text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Your health journey is unique. Select the primary objective that will anchor your Vitreous Hearth experience.
            </p>
          </motion.div>

          {/* Goal Selection Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
            {GOALS.map((goal, index) => {
              const Icon = goal.icon;
              const isSelected = selectedGoal === goal.id;

              return (
                <motion.button
                  key={goal.id}
                  onClick={() => setSelectedGoal(goal.id)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (index * 0.1), duration: 0.5 }}
                  className={`group relative flex flex-col justify-between p-8 min-h-[380px] rounded-[2rem] text-left transition-all duration-500 hover:-translate-y-2 border ${isSelected ? 'border-primary shadow-[0_0_30px_rgba(255,106,42,0.15)] bg-card/80' : 'border-border bg-[#211D19]'} ${index % 2 !== 0 ? 'md:mt-12' : ''}`}
                >
                  <div className="space-y-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 ${isSelected ? 'bg-primary text-primary-foreground' : 'bg-accent text-primary'}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="space-y-3">
                      <h3 className={`font-heading text-2xl font-bold leading-tight transition-colors ${isSelected ? 'text-primary' : 'group-hover:text-primary text-foreground'}`}>
                        {goal.title}
                      </h3>
                      <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                        {goal.description}
                      </p>
                    </div>
                  </div>
                  <div className="pt-6 flex items-center justify-between w-full">
                    <span className={`text-[10px] font-bold tracking-widest uppercase transition-colors ${isSelected ? 'text-primary' : 'text-muted-foreground/60 group-hover:text-primary/60'}`}>
                      {isSelected ? 'Selected' : 'Select Goal'}
                    </span>
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${isSelected ? 'bg-[#ff6a2a] border-transparent' : 'border-border group-hover:bg-[#ff6a2a] group-hover:border-transparent'}`}>
                      <ArrowRight className={`w-4 h-4 ${isSelected ? 'text-[#380d00]' : 'text-muted-foreground group-hover:text-[#380d00]'}`} />
                    </div>
                  </div>
                  {/* Hover Glow Layer */}
                  <div className="absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border-2 border-primary/20 shadow-[inset_0_0_20px_rgba(255,106,42,0.05)]" />
                </motion.button>
              );
            })}
          </div>

          {/* Footer Action */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-24 flex flex-col items-center gap-8"
          >
            <button 
              onClick={handleContinue}
              disabled={!selectedGoal}
              className={`px-12 py-5 rounded-full font-heading font-bold text-lg transition-all active:scale-95 group flex items-center gap-3 ${selectedGoal ? 'bg-gradient-to-r from-[#ff6a2a] to-[#a22d02] text-[#380d00] shadow-[0_15px_30px_rgba(255,106,42,0.3)] hover:shadow-[0_20px_40px_rgba(255,106,42,0.4)]' : 'bg-muted text-muted-foreground opacity-50 cursor-not-allowed'}`}
            >
              Continue to Profile
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <p className="text-[11px] font-sans text-muted-foreground/60 uppercase tracking-[0.3em]">
              You can adjust these goals at any time in settings
            </p>
          </motion.div>
        </section>
      </main>
    </>
  );
}
