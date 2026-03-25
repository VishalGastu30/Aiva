"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Watch, ArrowRight, ArrowLeft, Smartphone, Activity } from "lucide-react";
import { ProgressNav } from "@/components/onboarding/progress-nav";

export default function SmartExtrasPage() {
  const router = useRouter();

  const handleContinue = () => {
    router.push("/onboarding/review");
  };
  const handleBack = () => {
    router.push("/onboarding/risk");
  };

  return (
    <>
      <ProgressNav step={5} title="Smart Extras" totalSteps={6} />

      <main className="pt-32 pb-40 px-6 max-w-4xl mx-auto relative z-10 min-h-screen">
        <header className="mb-12 text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-foreground mb-4">Connect Your Life</h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">Vitreous Hearth works best when it has a continuous stream of your biometric data. Connect your devices for real-time analysis.</p>
          </motion.div>
        </header>

        <div className="space-y-6">
          {/* Apple Health Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl p-6 border border-border/50 shadow-xl flex items-center justify-between group hover:border-primary/50 transition-all"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <Smartphone className="text-foreground w-8 h-8 group-hover:text-primary transition-colors" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-foreground">Apple Health</h3>
                <p className="text-sm text-muted-foreground">Sync steps, sleep, and heart rate data.</p>
              </div>
            </div>
            <button className="px-6 py-2 rounded-full border border-border text-sm font-bold hover:bg-muted transition-colors">
              Connect
            </button>
          </motion.div>

          {/* Oura Ring Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl p-6 border border-border/50 shadow-xl flex items-center justify-between group hover:border-primary/50 transition-all"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <div className="w-8 h-8 rounded-full border-4 border-foreground group-hover:border-primary transition-colors" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-foreground">Oura Ring</h3>
                <p className="text-sm text-muted-foreground">Detailed sleep staging and readiness scores.</p>
              </div>
            </div>
            <button className="px-6 py-2 rounded-full border border-border text-sm font-bold hover:bg-muted transition-colors">
              Connect
            </button>
          </motion.div>

          {/* Garmin / WHOOP Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="bg-card rounded-2xl p-6 border border-border/50 shadow-xl flex items-center justify-between group hover:border-primary/50 transition-all"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <Watch className="text-foreground w-8 h-8 group-hover:text-primary transition-colors" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-foreground">Other Wearables</h3>
                <p className="text-sm text-muted-foreground">Garmin, WHOOP, Fitbit, and others via Google Fit.</p>
              </div>
            </div>
            <button className="px-6 py-2 rounded-full border border-border text-sm font-bold hover:bg-muted transition-colors">
              Connect
            </button>
          </motion.div>
          
          {/* Continuous Glucose Monitor (CGM) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="bg-[#1d1b19] rounded-2xl p-6 border border-border/50 shadow-xl flex items-center justify-between group hover:border-primary/50 transition-all"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-background flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <Activity className="text-primary w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-foreground">CGM Integration</h3>
                <p className="text-sm text-muted-foreground">Dexcom or FreeStyle Libre for metabolic tracking.</p>
              </div>
            </div>
            <button className="px-6 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20 hover:text-primary transition-colors border border-primary/20">
              Premium Feature
            </button>
          </motion.div>
        </div>

        {/* Footer Actions */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="mt-20 flex flex-col md:flex-row gap-4 items-center justify-between pt-12"
        >
          <button onClick={handleBack} className="px-8 py-4 text-muted-foreground font-bold uppercase tracking-widest hover:text-foreground transition-all flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <button 
            onClick={handleContinue}
            className="px-12 py-5 bg-card/50 border border-border text-foreground font-bold uppercase tracking-widest rounded-xl hover:bg-card hover:border-primary/50 hover:text-primary transition-all flex items-center gap-4 group"
          >
            Skip For Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </main>
    </>
  );
}
