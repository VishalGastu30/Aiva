"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { History, Activity, Calendar, AlertTriangle, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

type AnalysisRun = {
  id: string;
  overallScore: number;
  createdAt: string;
  diseaseRisks: any[];
  recommendations: any[];
};

export default function HistoryPage() {
  const [runs, setRuns] = useState<AnalysisRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadHistory() {
      try {
        const res = await fetch("/api/history");
        if (!res.ok) {
          if (res.status === 401) {
            setError("Authentication required.");
          } else {
            throw new Error("Failed to fetch history");
          }
        } else {
          const data = await res.json();
          setRuns(data.runs || []);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadHistory();
  }, []);

  if (loading) {
    return (
      <main className="pt-28 pb-40 px-6 max-w-screen-lg mx-auto flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-[#ff6a2a] animate-spin" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="pt-28 pb-40 px-6 max-w-screen-lg mx-auto">
        <div className="bg-[#221f1d] border border-[#5a4138]/50 rounded-2xl p-8 text-center text-[#ff6a2a]">
          <AlertTriangle className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <h2 className="text-xl font-bold font-heading mb-2">Access Denied</h2>
          <p className="text-sm font-medium">{error}</p>
          <Link href="/login" className="mt-6 inline-block bg-[#ff6a2a] text-[#380d00] font-bold py-3 px-8 rounded-xl hover:shadow-[0_0_20px_rgba(255,106,42,0.3)] transition-all">
            Log In
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-40 px-6 max-w-screen-lg mx-auto relative z-10 space-y-12">
      <header>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <History className="text-[#ff6a2a] w-7 h-7" />
            <h1 className="text-4xl font-heading font-bold text-[#e8e1dd]">Clinical Archive</h1>
          </div>
          <p className="text-[#a98a7f] max-w-xl font-medium">Your historical metabolic trajectories and past risk assessments.</p>
        </motion.div>
      </header>

      {runs.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#221f1d] border border-[#5a4138]/30 rounded-3xl p-12 text-center text-[#a98a7f]">
          <Activity className="w-16 h-16 mx-auto mb-6 opacity-20" />
          <p className="font-heading font-bold text-xl mb-2 text-[#e8e1dd]">No records established.</p>
          <p className="text-sm">Initiate your first health analysis to establish a baseline.</p>
        </motion.div>
      ) : (
        <div className="relative border-l border-[#5a4138]/30 ml-4 pl-8 space-y-12">
          {runs.map((run, i) => {
            const date = new Date(run.createdAt);
            const formattedDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
            const highRisks = run.diseaseRisks?.filter(r => r.riskLevel === 'High' || r.riskLevel === 'Critical') || [];

            return (
              <motion.div
                key={run.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-[#221f1d] border border-[#5a4138]/30 rounded-3xl p-8 hover:border-[#ffb59a]/30 transition-all group shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
              >
                {/* Timeline node */}
                <div className="absolute top-10 -left-[2.85rem] w-6 h-6 bg-[#151311] rounded-full border-2 border-[#5a4138] group-hover:border-[#ff6a2a] group-hover:shadow-[0_0_15px_rgba(255,106,42,0.4)] transition-all z-10" />

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-[#ffb59a]" />
                      <span className="text-xs font-bold text-[#a98a7f] uppercase tracking-widest">{formattedDate}</span>
                    </div>
                    <div className="flex items-end gap-3">
                      <span className="text-5xl font-heading font-bold text-[#e8e1dd] tracking-tight">{run.overallScore}</span>
                      <span className="text-sm text-[#a98a7f] font-medium pb-2 uppercase tracking-widest">Index Score</span>
                    </div>
                  </div>
                  
                  {highRisks.length > 0 ? (
                    <div className="bg-[#a22d02]/10 border border-[#a22d02]/30 px-4 py-3 rounded-xl flex items-center gap-3">
                      <AlertTriangle className="w-5 h-5 text-[#ffbeac]" />
                      <span className="text-[#ffbeac] font-bold text-sm tracking-wide">
                        {highRisks.length} Elevated Risk{highRisks.length > 1 ? 's' : ''} Detected
                      </span>
                    </div>
                  ) : (
                    <div className="bg-[#5a4138]/10 border border-[#5a4138]/30 px-4 py-3 rounded-xl flex items-center gap-3">
                      <Activity className="w-5 h-5 text-[#a98a7f]" />
                      <span className="text-[#a98a7f] font-bold text-sm tracking-wide">
                        Baseline Stable
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-6 border-t border-[#5a4138]/30">
                  {run.diseaseRisks?.slice(0, 3).map((risk: any) => (
                    <span key={risk.id} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#1d1b19] border border-[#5a4138]/50 text-[#e8e1dd]">
                      {risk.diseaseName} ({risk.riskPercent}%)
                    </span>
                  ))}
                  {(run.diseaseRisks?.length || 0) > 3 && (
                    <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#1d1b19] border border-[#5a4138]/50 text-[#a98a7f]">
                      +{(run.diseaseRisks?.length || 0) - 3} more
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </main>
  );
}
