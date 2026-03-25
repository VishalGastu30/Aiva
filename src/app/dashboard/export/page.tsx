"use client";

import { motion } from "framer-motion";
import { FileDown, FileText, Table, CheckCircle2 } from "lucide-react";
import { useHealthStore } from "@/store/useHealthStore";
import { useState } from "react";

export default function ExportPage() {
  const { results, overallScore, height, weight, age, gender, restingHr, sleep, exercise, stress, smoking, alcohol, familyHistory, currentConditions, doctorSummary } = useHealthStore();
  const [pdfExported, setPdfExported] = useState(false);
  const [csvExported, setCsvExported] = useState(false);

  const exportPDF = () => {
    if (!results || overallScore === null) return;
    
    const bmi = weight / ((height / 100) ** 2);
    const lines = [
      'VITREOUS HEARTH — HEALTH ANALYSIS REPORT',
      `Date: ${new Date().toLocaleDateString()}`,
      '',
      'DEMOGRAPHICS',
      `Age: ${age} | Sex: ${gender} | Height: ${height}cm | Weight: ${weight}kg`,
      `BMI: ${bmi.toFixed(1)} | Resting HR: ${restingHr} BPM`,
      `Exercise: ${exercise} | Sleep: ${sleep}h | Stress: ${stress}/10`,
      `Smoking: ${smoking} | Alcohol: ${alcohol}`,
      '',
      `VITREOUS INDEX: ${overallScore}/100`,
      '',
      'DISEASE RISK MATRIX',
      ...Object.entries(results).map(([name, r]) =>
        `  ${name.charAt(0).toUpperCase() + name.slice(1)}: ${r.riskPercent}% (${r.riskLevel})`
      ),
      '',
      'FAMILY HISTORY',
      familyHistory.length > 0 ? familyHistory.join(', ') : 'None reported',
      '',
      'CURRENT CONDITIONS',
      currentConditions.length > 0 ? currentConditions.join(', ') : 'None reported',
      '',
    ];
    
    if (doctorSummary) {
      lines.push('AI CLINICAL SUMMARY', doctorSummary, '');
    }
    
    lines.push('DISCLAIMER: This report is for informational purposes only.');

    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vitreous-health-report-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setPdfExported(true);
  };

  const exportCSV = () => {
    if (!results) return;
    
    const bmi = weight / ((height / 100) ** 2);
    const headers = ['Disease', 'Risk %', 'Risk Level', 'Score', 'Threshold', 'Matched Rules'];
    const rows = Object.entries(results).map(([name, r]) =>
      [name, r.riskPercent, r.riskLevel, r.score, r.threshold, r.matchedRules.map(m => m.condition).join('; ')].join(',')
    );
    
    const meta = [
      `# Patient: Age ${age}, ${gender}, ${height}cm, ${weight}kg, BMI ${bmi.toFixed(1)}`,
      `# Vitreous Index: ${overallScore}/100`,
      `# Date: ${new Date().toISOString()}`,
      '',
    ];
    
    const csv = [...meta, headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vitreous-health-data-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setCsvExported(true);
  };

  const hasData = results !== null && overallScore !== null;

  return (
    <main className="pt-28 pb-40 px-6 max-w-screen-lg mx-auto relative z-10">
      <header className="mb-12">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <FileDown className="text-primary w-7 h-7" />
            <h1 className="text-4xl font-heading font-bold">Export Report</h1>
          </div>
          <p className="text-muted-foreground max-w-lg">Download a comprehensive health analysis report to share with your practitioner or keep for your records.</p>
        </motion.div>
      </header>

      {!hasData && (
        <div className="text-center py-20">
          <p className="text-muted-foreground">No analysis data available. Complete a health check first to export reports.</p>
        </div>
      )}

      {hasData && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <motion.button
            onClick={exportPDF}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl p-8 border border-border/50 shadow-xl text-left hover:border-primary/50 hover:shadow-[0_0_20px_rgba(255,106,42,0.1)] transition-all group"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              {pdfExported ? <CheckCircle2 className="w-7 h-7 text-emerald-400" /> : <FileText className="w-7 h-7 text-primary" />}
            </div>
            <h3 className="font-heading font-bold text-xl mb-2">Full Report</h3>
            <p className="text-sm text-muted-foreground mb-4">Complete clinical analysis with risk matrix, factor breakdown, AI summary, and recommendations.</p>
            <span className="text-xs font-bold text-primary uppercase tracking-widest">{pdfExported ? '✓ Downloaded' : 'Download Report →'}</span>
          </motion.button>

          <motion.button
            onClick={exportCSV}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl p-8 border border-border/50 shadow-xl text-left hover:border-primary/50 hover:shadow-[0_0_20px_rgba(255,106,42,0.1)] transition-all group"
          >
            <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
              {csvExported ? <CheckCircle2 className="w-7 h-7 text-emerald-400" /> : <Table className="w-7 h-7 text-foreground group-hover:text-primary transition-colors" />}
            </div>
            <h3 className="font-heading font-bold text-xl mb-2">CSV Data</h3>
            <p className="text-sm text-muted-foreground mb-4">Raw data export with all metrics, scores, and matched rules for custom analysis.</p>
            <span className="text-xs font-bold text-muted-foreground group-hover:text-primary uppercase tracking-widest transition-colors">{csvExported ? '✓ Downloaded' : 'Download CSV →'}</span>
          </motion.button>
        </div>
      )}
    </main>
  );
}
