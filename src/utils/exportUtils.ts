import { jsPDF } from 'jspdf';
import type { ProjectData, TR55Results } from '../types';

/**
 * Export project data to JSON file
 */
export function exportToJSON(projectData: ProjectData): void {
  const dataStr = JSON.stringify(projectData, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${projectData.projectName || 'stormflow-project'}.json`;
  link.click();

  URL.revokeObjectURL(url);
}

/**
 * Export hydrograph data to CSV
 */
export function exportHydrographToCSV(results: TR55Results, projectName: string): void {
  const headers = ['Time (min)', 'Flow (cfs)'];
  const rows = results.hydrograph.flowData.map(data => [
    data.time.toFixed(2),
    data.flow.toFixed(2),
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${projectName || 'stormflow'}-hydrograph.csv`;
  link.click();

  URL.revokeObjectURL(url);
}

/**
 * Export complete report to PDF
 */
export function exportToPDF(projectData: ProjectData): void {
  const doc = new jsPDF();
  let yPos = 20;

  // Title
  doc.setFontSize(18);
  doc.text('StormFlow TR-55 Analysis Report', 20, yPos);
  yPos += 15;

  // Project Information
  doc.setFontSize(12);
  doc.text('Project Information', 20, yPos);
  yPos += 8;

  doc.setFontSize(10);
  doc.text(`Project Name: ${projectData.projectName}`, 25, yPos);
  yPos += 6;
  doc.text(`Location: ${projectData.projectLocation}`, 25, yPos);
  yPos += 6;
  doc.text(`Engineer: ${projectData.engineer}`, 25, yPos);
  yPos += 6;
  doc.text(`Date: ${projectData.date}`, 25, yPos);
  yPos += 12;

  // Drainage Area
  if (projectData.drainageArea) {
    doc.setFontSize(12);
    doc.text('Drainage Area', 20, yPos);
    yPos += 8;

    doc.setFontSize(10);
    const areaAcres = (projectData.drainageArea.area / 43560).toFixed(2);
    doc.text(`Area: ${areaAcres} acres`, 25, yPos);
    yPos += 6;
    doc.text(`Centroid: ${projectData.drainageArea.centroid[1].toFixed(5)}, ${projectData.drainageArea.centroid[0].toFixed(5)}`, 25, yPos);
    yPos += 12;
  }

  // Soil Type
  if (projectData.soilType) {
    doc.setFontSize(12);
    doc.text('Soil Information', 20, yPos);
    yPos += 8;

    doc.setFontSize(10);
    doc.text(`Hydrologic Soil Group: ${projectData.soilType.hydrologicGroup}`, 25, yPos);
    yPos += 6;
    doc.text(`Type: ${projectData.soilType.name}`, 25, yPos);
    yPos += 12;
  }

  // Land Uses
  if (projectData.landUses.length > 0) {
    doc.setFontSize(12);
    doc.text('Land Use Distribution', 20, yPos);
    yPos += 8;

    doc.setFontSize(10);
    projectData.landUses.forEach(lu => {
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }
      doc.text(`${lu.type}: ${lu.percentage.toFixed(1)}% (CN=${lu.curveNumber})`, 25, yPos);
      yPos += 6;
    });
    yPos += 6;
  }

  // Storm Event
  doc.setFontSize(12);
  doc.text('Storm Event', 20, yPos);
  yPos += 8;

  doc.setFontSize(10);
  doc.text(`${projectData.stormEvent.name}`, 25, yPos);
  yPos += 6;
  doc.text(`Rainfall: ${projectData.stormEvent.rainfall.toFixed(2)} inches`, 25, yPos);
  yPos += 6;
  doc.text(`Duration: ${projectData.stormEvent.duration} hours`, 25, yPos);
  yPos += 12;

  // Results
  if (projectData.results) {
    if (yPos > 240) {
      doc.addPage();
      yPos = 20;
    }

    doc.setFontSize(14);
    doc.text('TR-55 Analysis Results', 20, yPos);
    yPos += 10;

    doc.setFontSize(12);
    doc.text('Runoff Calculations', 20, yPos);
    yPos += 8;

    doc.setFontSize(10);
    doc.text(`Composite Curve Number: ${projectData.results.compositeCN.toFixed(1)}`, 25, yPos);
    yPos += 6;
    doc.text(`Runoff Depth: ${projectData.results.runoff.toFixed(2)} inches`, 25, yPos);
    yPos += 6;
    doc.text(`Runoff Volume: ${projectData.results.hydrograph.volume.toFixed(0)} cubic feet`, 25, yPos);
    yPos += 12;

    doc.setFontSize(12);
    doc.text('Time Parameters', 20, yPos);
    yPos += 8;

    doc.setFontSize(10);
    doc.text(`Time of Concentration: ${projectData.results.timeOfConcentration.toFixed(1)} minutes`, 25, yPos);
    yPos += 6;
    doc.text(`Time to Peak: ${projectData.results.hydrograph.timeOfPeak.toFixed(1)} minutes`, 25, yPos);
    yPos += 12;

    doc.setFontSize(12);
    doc.text('Peak Flow', 20, yPos);
    yPos += 8;

    doc.setFontSize(10);
    doc.text(`Peak Discharge: ${projectData.results.peakFlow.toFixed(2)} cfs`, 25, yPos);
    yPos += 12;

    // Add note
    doc.setFontSize(8);
    doc.setTextColor(100);
    doc.text('Note: This analysis uses NRCS TR-55 methodology. Results should be verified by a licensed professional engineer.', 20, yPos);
  }

  // Save the PDF
  doc.save(`${projectData.projectName || 'stormflow-report'}.pdf`);
}
