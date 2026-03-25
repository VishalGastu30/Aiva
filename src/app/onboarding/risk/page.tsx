"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { HeartPulse, CheckCircle2, ChevronRight, Cigarette, Wine, Info, ShieldAlert, X, PlusCircle, Activity, BrainCircuit } from "lucide-react";
import { ProgressNav } from "@/components/onboarding/progress-nav";
import { useHealthStore } from "@/store/useHealthStore";

const FAMILY_ITEMS = [
  { key: "Diabetes", label: "Type 2 Diabetes" },
  { key: "Heart Disease", label: "Cardiovascular" },
  { key: "Hypertension", label: "Hypertension" },
  { key: "Obesity", label: "Obesity" },
  { key: "Anxiety/Depression", label: "Anxiety / Depression" },
];

const CONDITION_OPTIONS = [
  "High Blood Pressure",
  "Blood Sugar Issues",
  "High Cholesterol",
  "Chronic Pain",
  "Breathing Issues",
];

const ALCOHOL_MAP: Record<string, string> = {
  "None": "None",
  "Social (1-2 drinks/week)": "Social",
  "Moderate (3-7 drinks/week)": "Weekly",
  "High (>7 drinks/week)": "Daily",
};

export default function RiskSignalsPage() {
  const router = useRouter();
  const store = useHealthStore();

  const [localSmoking, setLocalSmoking] = useState(store.smoking === "Daily Smoker" ? "Current" : store.smoking);
  const [localAlcohol, setLocalAlcohol] = useState("Social (1-2 drinks/week)");
  const [lastUsage, setLastUsage] = useState("1-5 Years");
  const [newSymptom, setNewSymptom] = useState("");
  const [localSymptoms, setLocalSymptoms] = useState<string[]>([]);
  const [localConditions, setLocalConditions] = useState<string[]>([...store.currentConditions]);
  const [localFamilyHistory, setLocalFamilyHistory] = useState<string[]>([...store.familyHistory]);

  const toggleFamilyHistory = (key: string) => {
    setLocalFamilyHistory(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  const toggleCondition = (cond: string) => {
    setLocalConditions(prev =>
      prev.includes(cond) ? prev.filter(c => c !== cond) : [...prev, cond]
    );
  };

  const addSymptom = () => {
    if (newSymptom.trim() && !localSymptoms.includes(newSymptom.trim())) {
      setLocalSymptoms([...localSymptoms, newSymptom.trim()]);
      setNewSymptom("");
    }
  };

  const removeSymptom = (s: string) => {
    setLocalSymptoms(localSymptoms.filter(x => x !== s));
  };

  const handleContinue = () => {
    // Map UI labels to store-compatible values
    const smokingMap: Record<string, string> = { "Never": "Never", "Former": "Former", "Occasional": "Occasional", "Current": "Daily Smoker" };
    store.setField('smoking', smokingMap[localSmoking] || 'Never');
    store.setField('alcohol', ALCOHOL_MAP[localAlcohol] || 'None');
    store.setField('familyHistory', localFamilyHistory);
    store.setField('currentConditions', localConditions);
    store.setField('symptoms' as any, localSymptoms);
    router.push("/onboarding/extras");
  };

  return (
    <>
      <ProgressNav step={4} title="Risk Signals" totalSteps={6} />

      <main className="pt-32 pb-40 px-6 max-w-6xl mx-auto relative z-10 min-h-screen border-b border-transparent">
        <header className="mb-12">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-foreground mb-2">Risk Signals</h1>
              <p className="text-muted-foreground max-w-xl text-lg">Identify underlying patterns through habits, lineage, and clinical history.</p>
            </div>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Section: Habits */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="md:col-span-8 bg-card rounded-2xl p-8 border border-border/50 relative overflow-hidden shadow-xl"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent opacity-30" />
            <div className="flex items-center gap-3 mb-8">
              <Cigarette className="text-primary w-6 h-6" />
              <h2 className="text-xl font-heading font-bold">Habits & Lifestyle</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block text-sm font-medium text-muted-foreground">Smoking Status</label>
                <div className="grid grid-cols-2 gap-2">
                  {["Never", "Former", "Occasional", "Current"].map((status) => (
                    <button 
                      key={status}
                      onClick={() => setLocalSmoking(status)}
                      className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${localSmoking === status ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:bg-muted'}`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="space-y-4">
                <label className="block text-sm font-medium text-muted-foreground">Alcohol Intake</label>
                <div className="relative">
                  <select 
                    value={localAlcohol}
                    onChange={(e) => setLocalAlcohol(e.target.value)}
                    className="w-full appearance-none bg-background border border-border/50 rounded-xl text-foreground focus:ring-2 focus:ring-primary py-3 px-4"
                  >
                    <option>None</option>
                    <option>Social (1-2 drinks/week)</option>
                    <option>Moderate (3-7 drinks/week)</option>
                    <option>High (&gt;7 drinks/week)</option>
                  </select>
                  <Wine className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              {localSmoking === "Former" && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                  className="sm:col-span-2 bg-muted/50 p-6 rounded-xl border-l-4 border-primary"
                >
                  <div className="flex gap-4 items-start">
                    <Info className="text-primary w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium mb-3 text-foreground">When was your last usage?</p>
                      <div className="flex flex-wrap gap-3">
                        {["Under 1 Year", "1-5 Years", "Over 5 Years"].map((time) => (
                          <button 
                            key={time}
                            onClick={() => setLastUsage(time)}
                            className={`px-4 py-2 rounded-full text-xs border transition-all ${lastUsage === time ? 'bg-primary text-[#380d00] border-transparent font-bold' : 'bg-background text-muted-foreground border-border/50 hover:bg-muted'}`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.section>

          {/* Section: Family History */}
          <motion.section 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
            className="md:col-span-4 bg-card rounded-2xl p-8 border border-border/50 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <HeartPulse className="text-[#ffb59f] w-6 h-6" />
              <h2 className="text-xl font-heading font-bold">Lineage</h2>
            </div>
            <div className="space-y-6">
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Select relevant family history</p>
              <div className="space-y-3">
                {FAMILY_ITEMS.map((item) => (
                  <label key={item.key} className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${localFamilyHistory.includes(item.key) ? 'bg-muted border-primary/30' : 'bg-background/50 border-border/30 hover:bg-muted/50'}`}>
                    <input 
                      type="checkbox" 
                      checked={localFamilyHistory.includes(item.key)}
                      onChange={() => toggleFamilyHistory(item.key)}
                      className="rounded text-primary bg-background border-border focus:ring-primary focus:ring-offset-background"
                    />
                    <span className="text-sm font-medium">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Section: Symptoms */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="md:col-span-5 bg-card rounded-2xl p-8 border border-border/50 relative group shadow-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-destructive/5 to-transparent pointer-events-none rounded-2xl" />
            <div className="flex items-center gap-3 mb-8 relative z-10">
              <ShieldAlert className="text-destructive w-6 h-6" />
              <h2 className="text-xl font-heading font-bold">Active Symptoms</h2>
            </div>
            <div className="space-y-4 relative z-10">
              {localSymptoms.map((symptom) => (
                <div key={symptom} className="p-4 rounded-xl border bg-muted/50 border-border/50 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-destructive/50" />
                    <span className="text-sm font-medium text-foreground">{symptom}</span>
                  </div>
                  <button onClick={() => removeSymptom(symptom)} className="text-muted-foreground hover:text-foreground transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {localSymptoms.length === 0 && (
                <p className="text-sm text-muted-foreground italic py-4 text-center">No symptoms added yet.</p>
              )}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSymptom}
                  onChange={(e) => setNewSymptom(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addSymptom()}
                  placeholder="Type a symptom..."
                  className="flex-1 bg-background border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:outline-none"
                />
                <button onClick={addSymptom} className="px-4 py-3 rounded-xl bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all flex items-center gap-2 text-sm font-bold">
                  <PlusCircle className="w-4 h-4" /> Add
                </button>
              </div>
            </div>
          </motion.section>

          {/* Section: Clinical Conditions */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="md:col-span-7 bg-card rounded-2xl p-8 border border-border/50 shadow-xl"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Activity className="text-primary w-6 h-6" />
                <h2 className="text-xl font-heading font-bold">Clinical Conditions</h2>
              </div>
              {localConditions.length > 0 && (
                <span className="text-xs font-bold text-muted-foreground py-1 px-3 bg-muted rounded-full">{localConditions.length} SELECTED</span>
              )}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CONDITION_OPTIONS.map((cond) => (
                <button
                  key={cond}
                  onClick={() => toggleCondition(cond)}
                  className={`bg-background p-5 rounded-2xl border text-left transition-all ${localConditions.includes(cond) ? 'border-primary/50 bg-primary/5' : 'border-border/50 hover:border-border'}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-bold tracking-tighter ${localConditions.includes(cond) ? 'text-primary' : 'text-muted-foreground'}`}>
                      {localConditions.includes(cond) ? 'SELECTED' : 'TAP TO SELECT'}
                    </span>
                    {localConditions.includes(cond) && <CheckCircle2 className="text-primary w-4 h-4" />}
                  </div>
                  <h3 className="text-base font-heading font-semibold">{cond}</h3>
                </button>
              ))}
            </div>
          </motion.section>
        </div>
      </main>

      {/* Floating Bottom Bar */}
      <motion.div 
        initial={{ y: 100 }} animate={{ y: 0 }} transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
        className="fixed bottom-0 left-0 w-full z-50 p-6 pointer-events-none"
      >
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 p-4 md:p-6 bg-[#1d1b19]/90 rounded-3xl border border-border/50 backdrop-blur-xl shadow-[0_-10px_40px_rgba(0,0,0,0.5)] pointer-events-auto">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <BrainCircuit className="text-primary w-6 h-6 animate-pulse" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Vitreous AI is analyzing...</p>
              <p className="text-xs text-muted-foreground">
                {localFamilyHistory.length} lineage factors · {localConditions.length} conditions · {localSymptoms.length} symptoms
              </p>
            </div>
          </div>
          <button 
            onClick={handleContinue}
            className="w-full md:w-auto px-8 py-3 rounded-xl bg-primary text-[#380d00] text-sm font-bold shadow-[0_5px_20px_rgba(255,106,42,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Continue Next
          </button>
        </div>
      </motion.div>
    </>
  );
}
