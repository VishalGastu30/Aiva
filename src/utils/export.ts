import { InferenceResults, UserData } from "@/lib/ml-engine";
import { jsPDF } from "jspdf";

export function generateCSV(userData: UserData, results: InferenceResults, overallScore: number) {
  let csv = "AI Health Analyzer Report\n";
  csv += "Generated," + new Date().toLocaleString() + "\n\n";
  
  csv += "Personal Information\n";
  csv += "Age," + userData.age + "\n";
  csv += "Height," + userData.height + " cm\n";
  csv += "BMI," + userData.bmi.toFixed(1) + "\n\n";

  csv += "Disease Risk Scores\n";
  csv += "Disease,Risk Score,Risk Level\n";

  Object.entries(results).forEach(([key, res]) => {
    csv += `${key.toUpperCase()},${Math.round(res.riskPercent)}%,${res.riskLevel}\n`;
  });

  csv += "\nOverall Risk Score," + overallScore + "%\n";

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Vitreous-Health-Report-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function generatePDF(userData: UserData, results: InferenceResults, overallScore: number) {
  const doc = new jsPDF();
  
  doc.setFontSize(22);
  doc.setTextColor(255, 106, 42); // Primary Ember color
  doc.text("Vitreous Hearth: AI Health Report", 20, 30);
  
  doc.setFontSize(12);
  doc.setTextColor(100, 100, 100);
  doc.text("Generated: " + new Date().toLocaleString(), 20, 45);
  
  doc.setFontSize(16);
  doc.setTextColor(0, 0, 0);
  doc.text("Overall Vitreous Index: " + overallScore + " / 100", 20, 65);
  
  let y = 85;
  doc.setFontSize(14);
  doc.text("Disease Risk Breakdown:", 20, y);
  y += 15;

  Object.entries(results).forEach(([key, res]) => {
    doc.setFontSize(12);
    doc.text(`${key.toUpperCase()}: ${Math.round(res.riskPercent)}% - ${res.riskLevel} Risk`, 30, y);
    y += 10;
  });

  doc.save(`Vitreous-Health-Report-${new Date().toISOString().slice(0,10)}.pdf`);
}
