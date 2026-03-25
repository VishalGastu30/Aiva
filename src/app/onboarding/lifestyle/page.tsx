"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Activity, Moon, Droplets, Dumbbell, Brain, Smartphone, UtensilsCrossed, ArrowRight, ArrowLeft, Frown, Meh, Smile } from "lucide-react";
import { ProgressNav } from "@/components/onboarding/progress-nav";
import { Slider } from "@/components/ui/slider";
import { useHealthStore } from "@/store/useHealthStore";

export default function LifestyleSnapshotPage() {
  const router = useRouter();
  const { sleep, stress, screentime, sitting, exercise, junkfood, water, setField } = useHealthStore();

  // Local UI state (not persisted to store)
  const [sleepQuality, setSleepQuality] = useState<"Restless" | "Steady" | "Deep">("Steady");
  const [cardio, setCardio] = useState(false);
  const [strength, setStrength] = useState(false);

  const stressLabel = stress <= 2 ? 'Zen' : stress <= 5 ? 'Moderate' : stress <= 7 ? 'High' : 'Peak';
  const setStressFromLabel = (label: string) => {
    const map: Record<string, number> = { 'Zen': 2, 'Moderate': 4, 'High': 7, 'Peak': 9 };
    setField('stress', map[label] || 4);
  };

  // Derive water glasses from store value
  const waterGlasses = water === 'Over 2L' ? 8 : water === '1-2L' ? 5 : 2;
  const setWaterGlasses = (g: number) => {
    if (g >= 8) setField('water', 'Over 2L');
    else if (g >= 4) setField('water', '1-2L');
    else setField('water', 'Under 1L');
  };

  // Map exercise toggles to store
  const updateExercise = () => {
    if (cardio && strength) setField('exercise', 'Daily');
    else if (cardio || strength) setField('exercise', '3-4x/week');
    else setField('exercise', 'Rarely/Never');
  };

  const toggleCardio = () => { setCardio(!cardio); setTimeout(updateExercise, 0); };
  const toggleStrength = () => { setStrength(!strength); setTimeout(updateExercise, 0); };

  const handleContinue = () => {
    updateExercise();
    router.push("/onboarding/review");
  };
  const handleBack = () => {
    router.push("/onboarding/body");
  };

  return (
    <>
      <ProgressNav step={3} title="Lifestyle Snapshot" totalSteps={6} />

      <main className="pt-32 pb-32 px-6 md:px-12 max-w-screen-2xl mx-auto min-h-screen relative z-10">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
            <span className="text-primary font-medium tracking-widest uppercase text-xs">Daily Log</span>
            <h1 className="text-5xl font-heading font-bold text-foreground tracking-tight">Lifestyle Snapshot</h1>
            <p className="text-muted-foreground max-w-md">Your biological narrative for the last 24 hours. Be precise, the hearth is listening.</p>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          {/* Sleep Card */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="md:col-span-8 bg-popover/80 backdrop-blur-md rounded-xl p-8 shadow-xl border border-border/50 relative overflow-hidden group"
          >
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700" />
            
            <div className="flex justify-between items-start mb-10 relative z-10">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Moon className="text-primary w-6 h-6" />
                  <h3 className="text-xl font-bold font-heading">Sleep Restorative Quality</h3>
                </div>
                {sleep < 7 && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#a22d02] text-[#ffbeac] text-[10px] font-bold uppercase tracking-tighter">
                    Sleep debt detected
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="text-4xl font-heading font-bold text-primary tracking-tighter">{sleep}<span className="text-lg opacity-50">h</span></span>
              </div>
            </div>

            <div className="space-y-8 relative z-10">
              <div>
                <div className="flex justify-between mb-4 text-sm font-medium text-muted-foreground">
                  <span>Duration</span>
                  <span className="text-primary">Target: 8h</span>
                </div>
                <Slider value={[sleep]} onValueChange={(v: any) => setField('sleep', typeof v === 'number' ? v : v[0])} min={2} max={12} step={0.5} className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-background [&_[role=slider]]:shadow-[0_0_15px_rgba(255,106,42,0.4)]" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Restless", icon: Frown },
                  { label: "Steady", icon: Meh },
                  { label: "Deep", icon: Smile }
                ].map((item) => {
                  const isSelected = sleepQuality === item.label;
                  const Icon = item.icon;
                  return (
                    <button 
                      key={item.label}
                      onClick={() => setSleepQuality(item.label as any)}
                      className={`py-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${isSelected ? 'bg-primary/20 border-primary/40 text-primary shadow-[0_0_15px_rgba(255,106,42,0.2)]' : 'bg-muted border-border hover:bg-muted/80 text-muted-foreground'}`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs uppercase tracking-widest">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.section>

          {/* Hydration Card */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="md:col-span-4 bg-card rounded-xl p-8 border border-border/50 shadow-xl min-h-[400px] flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <Droplets className="text-primary w-6 h-6" />
              {waterGlasses < 8 && (
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#3a0a00] text-[#ffbeac] text-[10px] font-bold uppercase tracking-tighter">
                  Hydration low
                </span>
              )}
            </div>
            <h3 className="text-xl font-heading font-bold mb-2">Water Intake</h3>
            <p className="text-muted-foreground text-sm mb-12">Track your cellular hydration levels for metabolic efficiency.</p>
            
            <div className="flex justify-between items-center mb-6">
               <span className="text-xs font-bold text-muted-foreground tracking-widest">{waterGlasses * 250}ml</span>
               <span className="text-xs font-bold text-primary tracking-widest">Target: 2000ml</span>
            </div>
            <Slider 
              value={[waterGlasses * 250]} 
              onValueChange={(v: any) => {
                 const val = typeof v === 'number' ? v : v[0];
                 setWaterGlasses(Math.round(val / 250));
              }} 
              min={0} max={3000} step={250} 
              className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-background" 
            />
            
            <div className="mt-8 grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((glassIndex) => (
                <div key={glassIndex} className={`h-16 rounded-lg overflow-hidden relative ${glassIndex < Math.floor(waterGlasses / 2) ? 'bg-primary' : 'bg-[#151311]'}`}>
                  {glassIndex === Math.floor(waterGlasses / 2) && waterGlasses % 2 !== 0 && (
                    <div className="absolute bottom-0 w-full h-1/2 bg-primary/40" />
                  )}
                </div>
              ))}
            </div>
          </motion.section>

          {/* Physical Activity Card */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="md:col-span-5 bg-popover/80 backdrop-blur-md rounded-xl p-8 shadow-xl border border-border/50"
          >
            <div className="flex items-center gap-2 mb-8">
              <Dumbbell className="text-primary w-6 h-6" />
              <h3 className="text-xl font-bold font-heading">Exercise & Load</h3>
            </div>
            <div className="space-y-6">
              <div 
                onClick={toggleCardio}
                className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-colors ${cardio ? 'bg-card border border-primary/20 shadow-[0_0_10px_rgba(255,106,42,0.1)]' : 'bg-card/50 border border-border/50 opacity-60'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-muted rounded-lg"><Activity className="w-5 h-5 text-foreground" /></div>
                  <div>
                    <p className="text-sm font-bold">Intense Cardio</p>
                    <p className="text-xs text-muted-foreground">{cardio ? 'Logged' : 'Not logged'}</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded flex items-center justify-center ${cardio ? 'bg-primary' : 'bg-muted'}`}>
                  {cardio && <div className="w-2 h-2 rounded-sm bg-[#380d00]" />}
                </div>
              </div>

              <div 
                onClick={toggleStrength}
                className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-colors ${strength ? 'bg-card border border-primary/20 shadow-[0_0_10px_rgba(255,106,42,0.1)]' : 'bg-card/50 border border-border/50 opacity-60'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-muted rounded-lg"><Dumbbell className="w-5 h-5 text-foreground" /></div>
                  <div>
                    <p className="text-sm font-bold">Strength Training</p>
                    <p className="text-xs text-muted-foreground">{strength ? 'Logged' : 'Not logged'}</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded flex items-center justify-center ${strength ? 'bg-primary' : 'bg-muted'}`}>
                  {strength && <div className="w-2 h-2 rounded-sm bg-[#380d00]" />}
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-border/50">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Sitting Time</p>
                <div className="text-right flex items-center gap-3">
                  {sitting >= 8 && <span className="block text-destructive text-[10px] font-bold uppercase">Sedentary pattern</span>}
                  <span className="text-2xl font-heading font-bold">{sitting}<span className="text-sm opacity-50 ml-1">h</span></span>
                </div>
              </div>
              <Slider 
                value={[sitting]} 
                onValueChange={(v: any) => setField('sitting', typeof v === 'number' ? v : v[0])} 
                min={0} max={16} step={0.5} 
                className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-background" 
              />
            </div>
          </motion.section>

          {/* Stress & Screen Time */}
          <div className="md:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Stress Level */}
            <motion.section 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}
              className="bg-card rounded-xl p-8 border border-border/50 shadow-xl flex flex-col"
            >
              <div className="flex justify-between items-center mb-6">
                <Brain className="text-primary w-6 h-6" />
                <span className="text-xs font-bold text-muted-foreground tracking-widest">CORTISOL CHECK</span>
              </div>
              <h4 className="font-heading font-bold text-lg mb-6">Internal Stress</h4>
              <div className="flex flex-wrap gap-2">
                {[ "Zen", "Moderate", "High", "Peak" ].map((level) => (
                  <button 
                    key={level}
                    onClick={() => setStressFromLabel(level)}
                    className={`px-4 py-2 rounded-full border text-xs font-bold uppercase transition-all ${stressLabel === level ? 'border-primary text-primary bg-primary/10' : 'border-border text-muted-foreground hover:bg-primary/5'}`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </motion.section>

            {/* Screen Time */}
            <motion.section 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.45 }}
              className="bg-muted rounded-xl p-8 border border-border/50 shadow-xl"
            >
              <div className="flex justify-between items-center mb-6">
                <Smartphone className="text-primary w-6 h-6" />
                <span className="text-3xl font-heading font-bold">{screentime}<span className="text-sm opacity-50">h</span></span>
              </div>
              <h4 className="font-heading font-bold text-lg mb-2">Screen Exposure</h4>
              <p className="text-xs text-muted-foreground mb-6">{screentime <= 4 ? 'Visual strain is within optimal levels.' : 'High screen exposure detected.'}</p>
              <div className="pt-2">
                <Slider 
                  value={[screentime]} 
                  onValueChange={(v: any) => setField('screentime', typeof v === 'number' ? v : v[0])} 
                  min={0} max={16} step={0.5} 
                  className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-background" 
                />
              </div>
            </motion.section>
            
            {/* Processed Food */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              className="md:col-span-2 bg-[#1d1b19] rounded-xl p-8 shadow-xl border border-border/50 flex flex-col md:flex-row items-center justify-between gap-8"
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-card flex items-center justify-center">
                  <UtensilsCrossed className="text-primary w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-xl">Processed Food Intake</h4>
                  <p className="text-sm text-muted-foreground">Did you consume inflammatory junk food today?</p>
                </div>
              </div>
              <div className="flex bg-card p-1 rounded-full w-full md:w-auto">
                <button 
                  onClick={() => setField('junkfood', 'Daily')}
                  className={`flex-1 md:w-32 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${junkfood === 'Daily' ? 'bg-primary text-[#380d00] shadow-[0_0_15px_rgba(255,106,42,0.3)]' : 'text-muted-foreground hover:bg-muted'}`}
                >
                  Yes
                </button>
                <button 
                  onClick={() => setField('junkfood', 'Never')}
                  className={`flex-1 md:w-32 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${junkfood === 'Never' ? 'bg-primary text-[#380d00] shadow-[0_0_15px_rgba(255,106,42,0.3)]' : 'text-muted-foreground hover:bg-muted'}`}
                >
                  No
                </button>
              </div>
            </motion.section>

          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-20 flex flex-col md:flex-row gap-4 items-center justify-between border-t border-border/50 pt-12">
          <button onClick={handleBack} className="px-8 py-4 text-muted-foreground font-bold uppercase tracking-widest hover:text-foreground transition-all flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            Previous Section
          </button>
          <button 
            onClick={handleContinue}
            className="px-12 py-5 bg-primary text-[#380d00] font-bold uppercase tracking-widest rounded-xl shadow-[0_10px_30px_rgba(255,106,42,0.3)] hover:scale-[1.02] transition-all flex items-center gap-4 group"
          >
            Review Summary
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </main>
    </>
  );
}
