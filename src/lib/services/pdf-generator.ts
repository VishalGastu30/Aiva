import jsPDF from "jspdf";
import "jspdf-autotable";

export async function generateRichPDF(runData: any, doctorSummary?: string): Promise<Buffer> {
  const doc = new jsPDF() as any; // Cast to access autotable

  // 1. Branding Header
  doc.setFillColor(21, 19, 17); // Aiva bg (#151311)
  doc.rect(0, 0, 210, 297, "F");

  doc.setTextColor(255, 106, 42); // Primary Ember (#ff6a2a)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.text("AIVA", 20, 30);
  
  doc.setFontSize(14);
  doc.setTextColor(232, 225, 221); // Text (#e8e1dd)
  doc.text("INTELLIGENCE PLATFORM REPORT", 20, 42);

  // 2. Metrics AutoTable
  doc.autoTable({
    startY: 60,
    head: [['Health Axis', 'Value', 'Score / Risk']],
    body: [
      ['Aiva Index', `${runData.overallScore}/100`, runData.severity || 'Unknown'],
      ['BMI', runData.bodyMetrics?.bmi?.toFixed(1) || 'N/A', 'Measured'],
      ['Stress Level', `${runData.lifestyleMetrics?.stress || 'N/A'}/10`, 'Self-Reported'],
    ],
    theme: 'plain',
    styles: { fillColor: [29, 27, 25], textColor: [232, 225, 221], font: 'helvetica' },
    headStyles: { fillColor: [255, 106, 42], textColor: [0, 0, 0], fontStyle: 'bold' }
  });

  // 3. Clinical Summary
  let currentY = (doc as any).lastAutoTable.finalY + 20;
  if (doctorSummary) {
    doc.setFontSize(16);
    doc.setTextColor(255, 181, 154); // Ember Light
    doc.text("Doctor Synthesis", 20, currentY);
    
    doc.setFontSize(11);
    doc.setTextColor(232, 225, 221);
    const lines = doc.splitTextToSize(doctorSummary.replace(/[#*`]/g, ''), 170);
    doc.text(lines, 20, currentY + 10);
  }

  return Buffer.from(doc.output('arraybuffer'));
}
