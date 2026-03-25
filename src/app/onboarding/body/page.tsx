"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Ruler, Weight, CalendarDays, Shrink, Heart, Sparkles } from "lucide-react";
import { ProgressNav } from "@/components/onboarding/progress-nav";
import { Slider } from "@/components/ui/slider";
import { useHealthStore } from "@/store/useHealthStore";

export default function BodySnapshotPage() {
  const router = useRouter();
  const { height, weight, age, waist, restingHr, gender, setField } = useHealthStore();
  
  const setHeight = (v: number) => setField('height', v);
  const setWeight = (v: number) => setField('weight', v);
  const setAge = (v: number) => setField('age', v);
  const setWaist = (v: number) => setField('waist', v);
  const setRestingHr = (v: number) => setField('restingHr', v);
  const setGender = (v: string) => setField('gender', v);

  const calculateBMI = (w: number, h: number) => {
    const heightInMeters = h / 100;
    return (w / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const bmi = parseFloat(calculateBMI(weight, height));
  const isOptimal = bmi >= 18.5 && bmi <= 24.9;
  
  const handleContinue = () => {
    router.push("/onboarding/lifestyle");
  };

  return (
    <>
      <ProgressNav step={2} title="Body Snapshot" totalSteps={6} />
      
      <main className="pt-32 pb-32 px-6 md:px-12 max-w-screen-2xl mx-auto min-h-screen relative z-10">
        <header className="mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} 
            className="font-heading text-4xl md:text-5xl font-bold tracking-tighter text-foreground mb-2"
          >
            Body Snapshot
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg font-medium"
          >
            Precision metrics for your vital equilibrium.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Input Grid (Left Panel) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Sex Segmented Input */}
            <div className="bg-popover/80 backdrop-blur-md border border-border/50 p-8 rounded-xl md:col-span-2 shadow-xl">
              <label className="block text-muted-foreground text-xs font-bold uppercase tracking-widest mb-6">Biological Identity</label>
              <div className="flex p-1 bg-background/50 rounded-xl gap-1">
                {["MALE", "FEMALE", "OTHER"].map((g) => (
                  <button 
                    key={g} 
                    onClick={() => setGender(g as any)}
                    className={`flex-1 py-4 text-sm font-bold rounded-lg transition-all ${gender === g ? 'bg-[#2c2927] text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Height Slider */}
            <div className="bg-popover/80 backdrop-blur-md border border-border/50 p-8 rounded-xl shadow-xl">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <label className="block text-muted-foreground text-xs font-bold uppercase tracking-widest mb-1">Height</label>
                  <span className="font-heading text-3xl font-bold text-foreground">{height}</span>
                  <span className="text-muted-foreground font-medium ml-1">cm</span>
                </div>
                <Ruler className="text-primary/40 w-8 h-8" />
              </div>
              <Slider value={[height]} onValueChange={(v: any) => setHeight(typeof v === 'number' ? v : v[0])} min={120} max={220} step={1} className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-background [&_[role=slider]]:shadow-[0_0_15px_rgba(255,106,42,0.4)]" />
            </div>

            {/* Weight Slider */}
            <div className="bg-popover/80 backdrop-blur-md border border-border/50 p-8 rounded-xl shadow-xl">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <label className="block text-muted-foreground text-xs font-bold uppercase tracking-widest mb-1">Weight</label>
                  <span className="font-heading text-3xl font-bold text-foreground">{weight}</span>
                  <span className="text-muted-foreground font-medium ml-1">kg</span>
                </div>
                <Weight className="text-primary/40 w-8 h-8" />
              </div>
              <Slider value={[weight]} onValueChange={(v: any) => setWeight(typeof v === 'number' ? v : v[0])} min={40} max={150} step={1} className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-background [&_[role=slider]]:shadow-[0_0_15px_rgba(255,106,42,0.4)]" />
            </div>

            {/* Age Slider */}
            <div className="bg-popover/80 backdrop-blur-md border border-border/50 p-8 rounded-xl shadow-xl">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <label className="block text-muted-foreground text-xs font-bold uppercase tracking-widest mb-1">Age</label>
                  <span className="font-heading text-3xl font-bold text-foreground">{age}</span>
                  <span className="text-muted-foreground font-medium ml-1">yrs</span>
                </div>
                <CalendarDays className="text-primary/40 w-8 h-8" />
              </div>
              <Slider value={[age]} onValueChange={(v: any) => setAge(typeof v === 'number' ? v : v[0])} min={18} max={100} step={1} className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-background [&_[role=slider]]:shadow-[0_0_15px_rgba(255,106,42,0.4)]" />
            </div>

            {/* Waist Slider */}
            <div className="bg-popover/80 backdrop-blur-md border border-border/50 p-8 rounded-xl shadow-xl">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <label className="block text-muted-foreground text-xs font-bold uppercase tracking-widest mb-1">Waist Circ.</label>
                  <span className="font-heading text-3xl font-bold text-foreground">{waist}</span>
                  <span className="text-muted-foreground font-medium ml-1">cm</span>
                </div>
                <Shrink className="text-primary/40 w-8 h-8" />
              </div>
              <Slider value={[waist]} onValueChange={(v: any) => setWaist(typeof v === 'number' ? v : v[0])} min={60} max={140} step={1} className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-background [&_[role=slider]]:shadow-[0_0_15px_rgba(255,106,42,0.4)]" />
            </div>

            {/* Resting HR Grid */}
            <div className="bg-popover/80 backdrop-blur-md border border-border/50 p-8 rounded-xl md:col-span-2 shadow-xl">
              <div className="flex justify-between items-center mb-6">
                <label className="block text-muted-foreground text-xs font-bold uppercase tracking-widest">Resting Heart Rate</label>
                <div className="flex items-center gap-2 text-primary">
                  <Heart className="fill-current w-5 h-5" />
                  <span className="font-heading font-bold">{restingHr} BPM</span>
                </div>
              </div>
              <div className="grid grid-cols-10 gap-2">
                {[40, 50, 60, 70, 80, 90, 100, 110, 120].map((val) => {
                  // closest to restingHr
                  const isActive = Math.abs(val - restingHr) < 10 && val <= restingHr;
                  return (
                    <button 
                      key={val} 
                      onClick={() => setRestingHr(val)}
                      className={`h-12 rounded-lg flex items-center justify-center font-bold text-xs transition-all ${isActive ? 'bg-primary text-[#380d00] shadow-[0_0_20px_rgba(255,106,42,0.4)] scale-105' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
                    >
                      {val}{val === 120 ? '+' : ''}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Analysis Sidebar (Right Panel) */}
          <motion.aside 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
            className="lg:col-span-4 space-y-6 lg:sticky lg:top-32"
          >
            {/* Live BMI Card */}
            <div className="bg-card p-8 rounded-2xl relative overflow-hidden group border border-border/50 shadow-2xl">
              <div className="absolute -right-4 -top-4 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all" />
              <h3 className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-10">Calculated Index</h3>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="font-heading text-7xl font-bold tracking-tighter text-primary">{bmi}</span>
                <span className="font-heading text-2xl font-bold text-foreground">BMI</span>
              </div>
              <div className="flex items-center gap-2 mb-8">
                <span className={`w-2 h-2 rounded-full ${isOptimal ? 'bg-emerald-400' : 'bg-destructive'}`} />
                <p className={`${isOptimal ? 'text-emerald-400' : 'text-destructive'} font-bold tracking-tight uppercase`}>
                  {isOptimal ? 'Optimal Range' : 'Attention Needed'}
                </p>
              </div>
              <div className="space-y-4 pt-6 mt-6 border-t border-border">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Target Weight</span>
                  <span className="font-bold text-foreground">{Math.round(22 * (height/100) * (height/100))} kg</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Waist-to-Height</span>
                  <span className="font-bold text-foreground">{(waist / height).toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Status Insights Card */}
            <div className="bg-[#211D19] p-8 rounded-2xl border border-border/50 shadow-xl">
              <h3 className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-6">Current Status Analysis</h3>
              
              <div className="mb-8">
                <label className="block text-muted-foreground text-[10px] font-bold uppercase mb-2">Health Risk Band</label>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden flex">
                    <div className="w-1/4 h-full bg-emerald-500" />
                    <div className="w-1/4 h-full bg-primary/30 border-r-2 border-primary shadow-[0_0_10px_rgba(255,106,42,0.5)]" />
                  </div>
                  <span className="text-sm font-bold text-primary">LOW</span>
                </div>
              </div>

              <div className="p-4 bg-background/50 rounded-xl mb-6">
                <div className="flex gap-3">
                  <Sparkles className="text-primary w-6 h-6 shrink-0" />
                  <p className="text-sm text-foreground font-medium leading-relaxed italic">
                    {isOptimal
                      ? `"BMI ${bmi} is within the optimal range (18.5-24.9). Your waist-to-height ratio of ${(waist/height).toFixed(2)} ${waist/height < 0.5 ? 'indicates low visceral fat risk' : 'suggests room for improvement'}."`
                      : bmi < 18.5
                        ? `"BMI ${bmi} is below the healthy range. Consider consulting a nutritionist to build a healthy weight gain plan."`
                        : `"BMI ${bmi} indicates elevated body composition risk. The Vitreous engine will factor this into your disease risk matrix."`
                    }
                  </p>
                </div>
              </div>

              <button 
                onClick={handleContinue}
                className="w-full bg-primary text-[#380d00] font-heading font-bold py-4 rounded-xl shadow-[0_10px_30px_rgba(255,106,42,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                CONTINUE TO LIFESTYLE
              </button>
            </div>
          </motion.aside>
        </div>
      </main>
    </>
  );
}
