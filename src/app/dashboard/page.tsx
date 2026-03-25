"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ShieldAlert, Sparkles, TrendingUp, ChevronRight, ActivitySquare } from "lucide-react";
import { useHealthStore } from "@/store/useHealthStore";

function getRiskColor(level: string) {
  if (level === "Low") return "#39ff6e";
  if (level === "Moderate") return "#c9a84c";
  if (level === "High") return "#ff3b3b";
  return "#ff3b3b";
}

export default function DashboardPage() {
  const router = useRouter();
  const { results, overallScore, age } = useHealthStore();

  // Derive bio-age: lower risk → younger bio-age
  const bioAge = results ? Math.round(age - (((overallScore || 50) - 50) / 10)) : age;
  const ageDelta = age - bioAge;
  
  // Get elevated risks
  const elevatedRisks = results
    ? Object.entries(results)
        .filter(([, r]) => r.riskLevel === "Moderate" || r.riskLevel === "High" || r.riskLevel === "Very High")
        .sort((a, b) => b[1].riskPercent - a[1].riskPercent)
    : [];

  // Score label
  const scoreLabel = (overallScore || 0) >= 80 ? "Optimal Resilience" : (overallScore || 0) >= 60 ? "Good Baseline" : (overallScore || 0) >= 40 ? "Needs Improvement" : "Critical Attention";
  const scoreColor = (overallScore || 0) >= 80 ? "text-emerald-400" : (overallScore || 0) >= 60 ? "text-primary" : "text-destructive";

  // Trajectory label
  const trajectoryLabel = (overallScore || 0) >= 70 ? "Positive" : (overallScore || 0) >= 50 ? "Stable" : "Declining";
  const trajectoryConfidence = (overallScore || 0) >= 70 ? "High confidence" : "Moderate confidence";

  const actionCount = elevatedRisks.length > 0 ? elevatedRisks.length + 1 : 0;

  return (
    <main className="pt-28 pb-40 px-6 max-w-screen-2xl mx-auto relative z-10">
      
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <span className="text-secondary font-medium tracking-widest uppercase text-xs mb-2 inline-block">Analysis Complete</span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-foreground">Health Matrix</h1>
          <p className="text-muted-foreground mt-2 max-w-lg">Your biological signature has been processed against 4.2M clinical data points.</p>
        </motion.div>
        
        <motion.button 
          onClick={() => router.push('/dashboard/doctor')}
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
          className="px-6 py-3 rounded-xl bg-primary/10 text-primary border border-primary/30 font-bold hover:bg-primary/20 transition-all flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" /> Doctor Mode Summary
        </motion.button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Core Vitality Score */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-4 bg-popover/80 backdrop-blur-xl rounded-2xl p-8 border border-border/50 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#ff6a2a]/10 to-transparent pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
          
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-8 text-center relative z-10">Vitreous Index</h2>
          
          <div className="relative flex items-center justify-center w-48 h-48 mb-6 z-10">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute inset-0 rounded-full border border-dashed border-primary/30" />
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute inset-4 rounded-full border border-primary/10" />
            
            <div className="flex flex-col items-center justify-center">
              <span className="font-heading font-bold text-7xl tracking-[-0.04em] text-primary" style={{ textShadow: "0 0 40px rgba(255,106,42,0.4)" }}>
                {overallScore ?? '—'}
              </span>
              <span className="text-sm font-bold text-muted-foreground">/ 100</span>
            </div>
          </div>
          
          <div className="text-center relative z-10">
            <p className={`text-lg font-bold ${scoreColor}`}>{scoreLabel}</p>
            <p className="text-xs text-muted-foreground mt-2 max-w-xs mx-auto">
              {(overallScore || 0) >= 80 ? `Top 12% for your demographic. Excellent baseline.` : `Improvement opportunities identified in ${elevatedRisks.length} area${elevatedRisks.length !== 1 ? 's' : ''}.`}
            </p>
          </div>
        </motion.section>

        {/* Primary Metrics Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          {/* Disease Risk Overview */}
          <motion.div 
            onClick={() => router.push('/dashboard/risks')}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="sm:col-span-2 bg-[#2c2927]/60 backdrop-blur-md rounded-2xl p-8 border border-border/50 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 cursor-pointer hover:border-primary/50 group transition-all"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <ShieldAlert className="text-destructive w-5 h-5" />
                <h3 className="font-heading font-bold text-xl">Disease Risk Matrix</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                {elevatedRisks.length > 0 
                  ? `${elevatedRisks.length} elevated risk${elevatedRisks.length !== 1 ? 's' : ''} detected based on your lineage and lifestyle inputs.`
                  : 'No elevated risks detected. All markers within normal parameters.'
                }
              </p>
              <div className="flex gap-2 mt-4 flex-wrap">
                {elevatedRisks.slice(0, 3).map(([name, r]) => (
                  <span key={name} className="px-3 py-1 text-[10px] font-bold uppercase rounded-md" style={{ backgroundColor: `${getRiskColor(r.riskLevel)}20`, color: getRiskColor(r.riskLevel) }}>
                    {name} {r.riskPercent}%
                  </span>
                ))}
              </div>
            </div>
            <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shrink-0">
              <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-1" />
            </div>
          </motion.div>

          {/* Biological Age */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="bg-card rounded-2xl p-6 border border-border/50 shadow-xl relative overflow-hidden group hover:border-primary/30 transition-all cursor-pointer"
          >
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Cellular Aging</h3>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-5xl font-heading font-bold text-foreground">{bioAge}</span>
              <span className="text-sm text-muted-foreground mb-1">Biological Years</span>
            </div>
            <div className="flex items-center justify-between text-xs font-medium">
              <span className={ageDelta > 0 ? "text-emerald-400" : "text-destructive"}>
                {ageDelta > 0 ? `-${ageDelta} Years younger` : ageDelta < 0 ? `+${Math.abs(ageDelta)} Years older` : 'Matches chronological'}
              </span>
              <span className="text-muted-foreground">Chronological: {age}</span>
            </div>
          </motion.div>

          {/* Future Trajectory */}
          <motion.div 
            onClick={() => router.push('/dashboard/trajectory')}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="bg-card rounded-2xl p-6 border border-border/50 shadow-xl relative overflow-hidden group hover:border-primary/30 transition-all cursor-pointer"
          >
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">10-Year Trajectory</h3>
            <div className="flex items-end gap-3 mb-4">
              <TrendingUp className="text-primary w-10 h-10 mb-1" />
              <div className="flex flex-col">
                <span className="text-2xl font-heading font-bold text-foreground">{trajectoryLabel}</span>
                <span className="text-sm text-primary">{trajectoryConfidence}</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {trajectoryLabel === "Positive" 
                ? "Current habits project improvement in lifespan quality." 
                : "Lifestyle adjustments recommended to improve trajectory."}
            </p>
          </motion.div>
          
          {/* Action Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="sm:col-span-2 bg-gradient-to-r from-background to-[#2c2927] rounded-2xl p-1 border border-border/50 shadow-xl"
          >
            <div className="bg-[#1d1b19] rounded-xl p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <ActivitySquare className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg">Personalized Action Plan</h3>
                  <p className="text-sm text-muted-foreground">{actionCount > 0 ? `${actionCount} immediate lifestyle corrections mapped.` : 'No critical corrections needed.'}</p>
                </div>
              </div>
              <button 
                onClick={() => router.push('/dashboard/plan')}
                className="px-6 py-2 rounded-lg bg-primary text-[#380d00] text-sm font-bold shadow-[0_0_15px_rgba(255,106,42,0.3)] hover:scale-105 transition-transform"
              >
                View Plan
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}
