"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ClipboardCopy, Download, Loader2, ChevronDown, CheckCircle2, History } from "lucide-react";
import ReactMarkdown from "react-markdown";
import jsPDF from "jspdf";

type Run = {
  id: string;
  createdAt: string;
  overallScore: number;
  diseaseRisks: any[];
  doctorSummary?: { llmGeneratedText: string };
};

export default function DoctorModePage() {
  const [runs, setRuns] = useState<Run[]>([]);
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const res = await fetch("/api/history");
        if (res.ok) {
          const data = await res.json();
          setRuns(data.runs || []);
          if (data.runs?.length > 0) {
            handleSelectRun(data.runs[0]);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, []);

  const handleSelectRun = async (run: Run) => {
    setSelectedRun(run);
    setDropdownOpen(false);
    
    if (run.doctorSummary?.llmGeneratedText) {
      setSummary(run.doctorSummary.llmGeneratedText);
      return;
    }

    setGenerating(true);
    try {
      // Build prompt string from past risk data
      const diseaseSummary = run.diseaseRisks?.map(r => `${r.diseaseName}: ${r.riskPercent}% (${r.riskLevel})`).join(', ') || 'No specific risks.';
      const prompt = `You are a medical AI assistant. Generate a beautifully structured clinical markdown summary for a patient health profile.
Vitreous Index Score: ${run.overallScore}/100.
Elevated Risks: ${diseaseSummary}

Structure the markdown with:
# Clinical Executive Summary
## Risk Profile Analysis
## Elevated Physiological Vectors (with bullet points)
## Targeted Interventions (5 actionable recommendations)
Keep the tone highly clinical, objective, and authoritative.`;

      const res = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'qwen2.5:1.5b-instruct', prompt, stream: false, options: { temperature: 0.1, num_predict: 800 } })
      });

      if (res.ok) {
        const json = await res.json();
        const text = json.response;
        setSummary(text);
        
        // Save back to DB
        await fetch('/api/doctor-summary/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ analysisRunId: run.id, doctorSummary: text })
        });
      } else {
        throw new Error('LLM Failed');
      }
    } catch {
      setSummary("# Analysis Generation Failed\n\nThe local intelligence node (Qwen) was unreachable or failed to process the request. To enable dynamic Doctor Mode generation, ensure Ollama is actively serving the Qwen2.5 model on port 11434.");
    } finally {
      setGenerating(false);
    }
  };

  const copyToClipboard = () => {
    if (summary) {
      navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const exportPDF = () => {
    if (!summary) return;
    const doc = new jsPDF();
    
    // Draw Dark Background
    doc.setFillColor(21, 19, 17); // #151311
    doc.rect(0, 0, 210, 297, "F");

    // Header
    doc.setTextColor(255, 106, 42); // #ff6a2a
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("Vitreous Hearth: Clinical Evaluation", 15, 20);

    // Meta
    doc.setTextColor(169, 138, 127); // #a98a7f
    doc.setFontSize(10);
    doc.text(`Record ID: ${selectedRun?.id || 'N/A'}`, 15, 28);
    const dateStr = selectedRun ? new Date(selectedRun.createdAt).toLocaleString() : new Date().toLocaleString();
    doc.text(`Generated: ${dateStr}`, 15, 33);

    // Body Text
    doc.setTextColor(232, 225, 221); // #e8e1dd
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    
    // Simple text wrapping for PDF
    const lines = doc.splitTextToSize(summary.replace(/[#*]/g, ''), 180);
    doc.text(lines, 15, 45);

    doc.save(`clinical_report_${selectedRun?.id.slice(0, 8) || 'export'}.pdf`);
  };

  return (
    <main className="pt-28 pb-40 px-6 max-w-screen-lg mx-auto relative z-10">
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="text-[#ff6a2a] w-7 h-7" />
            <h1 className="text-4xl font-heading font-bold text-[#e8e1dd]">Intelligence Node</h1>
          </div>
          <p className="text-[#a98a7f] max-w-xl font-medium">Extract synthesized clinical patterns from your health matrix to share with your primary care provider.</p>
        </motion.div>

        {runs.length > 0 && (
          <div className="relative z-50">
            <label className="block text-[10px] font-bold text-[#a98a7f] uppercase tracking-widest mb-2 ml-1">Target Evaluation Record</label>
            <div 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-full md:w-64 bg-[#1d1b19] border border-[#5a4138]/50 rounded-xl px-4 py-3 flex items-center justify-between cursor-pointer hover:border-[#ff6a2a]/50 transition-colors shadow-[0_4px_15px_rgba(0,0,0,0.2)]"
            >
              <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
                <History className="w-4 h-4 text-[#ffb59a] shrink-0" />
                <span className="text-sm font-bold text-[#e8e1dd] truncate">
                  {selectedRun ? new Date(selectedRun.createdAt).toLocaleString() : "Select Record"}
                </span>
              </div>
              <ChevronDown className={`w-4 h-4 text-[#a98a7f] transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
            </div>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
                  className="absolute top-full mt-2 w-full bg-[#221f1d] border border-[#5a4138]/50 shadow-[0_20px_40px_rgba(0,0,0,0.6)] rounded-xl overflow-hidden max-h-60 overflow-y-auto"
                >
                  {runs.map(run => (
                    <div 
                      key={run.id}
                      onClick={() => handleSelectRun(run)}
                      className="px-4 py-3 hover:bg-[#ff6a2a]/10 cursor-pointer border-b border-[#5a4138]/20 last:border-0 transition-colors flex justify-between items-center"
                    >
                      <span className="text-sm text-[#e8e1dd] font-medium">{new Date(run.createdAt).toLocaleString()}</span>
                      <span className="text-xs font-bold text-[#ffb59a]">Score: {run.overallScore}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </header>

      {/* Floating Action Bar */}
      <AnimatePresence>
        {summary && !generating && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-[#151311]/80 backdrop-blur-xl border border-[#ff6a2a]/30 p-2 rounded-2xl shadow-[0_20px_50px_rgba(255,106,42,0.15)] flex items-center gap-2"
          >
             <button onClick={copyToClipboard} className="px-6 py-3 rounded-xl hover:bg-[#221f1d] text-[#e8e1dd] text-sm font-bold transition-colors flex items-center gap-2 relative">
               <AnimatePresence>
                 {copied && (
                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#39ff6e]/20 text-[#39ff6e] border border-[#39ff6e]/50 px-3 py-1 rounded-lg text-xs whitespace-nowrap shadow-[0_0_10px_rgba(57,255,110,0.2)]">
                     Copied to clipboard
                   </motion.div>
                 )}
               </AnimatePresence>
               {copied ? <CheckCircle2 className="w-4 h-4 text-[#39ff6e]" /> : <ClipboardCopy className="w-4 h-4 text-[#ffb59a]" />}
               {copied ? "Copied" : "Copy Source"}
             </button>
             <div className="w-[1px] h-6 bg-[#5a4138]/50" />
             <button onClick={exportPDF} className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#ff6a2a] to-[#ff4500] text-[#380d00] text-sm font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(255,106,42,0.4)] hover:scale-105 active:scale-95 transition-all">
               <Download className="w-4 h-4" /> Export Report (PDF)
             </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#1d1b19] rounded-3xl p-8 md:p-12 border border-[#5a4138]/30 shadow-[0_20px_60px_rgba(0,0,0,0.4)] min-h-[500px]"
      >
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full py-32 gap-4">
            <Loader2 className="w-10 h-10 text-[#ff6a2a] animate-spin" />
            <p className="text-[#a98a7f] font-medium tracking-wide">Retrieving historical intelligence...</p>
          </div>
        ) : generating ? (
          <div className="flex flex-col items-center justify-center h-full py-32 gap-6 relative">
            <div className="absolute inset-0 bg-[#ff6a2a]/5 rounded-full blur-[100px] animate-pulse" />
            <Loader2 className="w-12 h-12 text-[#ff6a2a] animate-spin relative z-10" />
            <div className="text-center relative z-10">
              <h3 className="font-heading font-bold text-xl text-[#e8e1dd] mb-2">Neural Synthesis Active</h3>
              <p className="text-[#a98a7f] text-sm">Deriving objective clinical markers via Qwen2.5 Engine.</p>
            </div>
          </div>
        ) : !summary ? (
          <div className="flex flex-col items-center justify-center h-full py-32 text-center">
            <Sparkles className="w-12 h-12 text-[#5a4138] mb-4" />
            <p className="text-[#a98a7f] font-medium">No intelligence selected. Choose a record from the dropdown.</p>
          </div>
        ) : (
          <div className="prose prose-invert max-w-none prose-p:text-[#e8e1dd] prose-p:leading-relaxed prose-headings:font-heading prose-headings:text-[#ffb59a] prose-h1:text-3xl prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-a:text-[#ff6a2a] prose-strong:text-[#ffb59a] prose-li:text-[#a98a7f] prose-li:marker:text-[#ff6a2a]">
            <ReactMarkdown>{summary}</ReactMarkdown>
          </div>
        )}
      </motion.div>
    </main>
  );
}
