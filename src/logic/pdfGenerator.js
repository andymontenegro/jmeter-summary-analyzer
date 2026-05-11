import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { fmtManufacturer } from './analyzer';

/**
 * Generates a PDF report from the analysis data.
 * 
 * @param {Object} data - Analysis results containing kpis and tables.
 * @param {string} fileName - Original CSV file name.
 */
export function generatePDF(data, fileName) {
  const doc = jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header
  doc.setFontSize(20);
  doc.setTextColor(40, 40, 40);
  doc.text('JMeter Functional Analysis Report', 14, 22);
  
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Source: ${fileName}`, 14, 30);
  doc.text(`Date: ${new Date().toLocaleString()}`, 14, 35);

  // KPIs Section
  doc.setFontSize(14);
  doc.setTextColor(40, 40, 40);
  doc.text('Key Performance Indicators', 14, 48);
  
  const kpiData = [
    ['Total CreateQuery Executed', data.kpis.totalCQ],
    ['100% CreateQuery Failed', data.kpis.failedCQ],
    ['Manufacturers with 0 Success', data.kpis.noSuccessManufacturers],
    ['Largest Dataset (Avg. Bytes)', data.kpis.largestByBytes ? `${fmtManufacturer(data.kpis.largestByBytes.manufacturer)} (${data.kpis.largestByBytes.avgBytes.toFixed(0)} B)` : 'N/A']
  ];

  autoTable(doc, {
    startY: 52,
    head: [['KPI', 'Value']],
    body: kpiData,
    theme: 'striped',
    headStyles: { fillColor: [59, 130, 246] }
  });

  // Table Helper
  const addReportTable = (title, columns, rows, startY) => {
    doc.setFontSize(14);
    doc.text(title, 14, startY);
    
    autoTable(doc, {
      startY: startY + 4,
      head: [columns.map(c => c.label)],
      body: rows.map(r => columns.map(c => {
        const val = r[c.key];
        if (c.format === 'manufacturer') return fmtManufacturer(val);
        if (c.format === 'percent') return `${Number(val).toFixed(2)}%`;
        if (c.format === 'ms') return `${Math.round(val)}ms`;
        return val;
      })),
      theme: 'grid',
      headStyles: { fillColor: [71, 85, 105] },
      styles: { fontSize: 8 }
    });
    return doc.lastAutoTable.finalY + 15;
  };

  let currentY = doc.lastAutoTable.finalY + 15;

  // Tables
  currentY = addReportTable('CreateQuery - Failing Datasets', 
    [{ key: 'manufacturer', label: 'Manufacturer', format: 'manufacturer' }, { key: 'datasetId', label: 'ID' }, { key: 'datasetName', label: 'Name' }, { key: 'errorPct', label: 'Error', format: 'percent' }], 
    data.tables.createQueryFails, currentY);

  if (currentY > 250) { doc.addPage(); currentY = 20; }
  currentY = addReportTable('Home Page - Failing Requests', 
    [{ key: 'manufacturer', label: 'Manufacturer', format: 'manufacturer' }, { key: 'errorPct', label: 'Error', format: 'percent' }, { key: 'samples', label: 'Samples' }], 
    data.tables.homeFails, currentY);

  if (currentY > 250) { doc.addPage(); currentY = 20; }
  currentY = addReportTable('Home Failed + CreateQuery Failed', 
    [{ key: 'manufacturer', label: 'Manufacturer', format: 'manufacturer' }, { key: 'failedCount', label: 'Failed DS' }, { key: 'totalCount', label: 'Total DS' }], 
    data.tables.homeFailedDatasetsFailed, currentY);

  if (currentY > 250) { doc.addPage(); currentY = 20; }
  currentY = addReportTable('Home Failed + CreateQuery Success', 
    [{ key: 'manufacturer', label: 'Manufacturer', format: 'manufacturer' }, { key: 'successCount', label: 'Success DS' }, { key: 'totalCount', label: 'Total DS' }], 
    data.tables.homeFailedDatasetsSuccess, currentY);

  if (currentY > 250) { doc.addPage(); currentY = 20; }
  currentY = addReportTable('Manufacturers - All Datasets Failed', 
    [{ key: 'manufacturer', label: 'Manufacturer', format: 'manufacturer' }, { key: 'failedCount', label: 'Failed DS' }], 
    data.tables.allDatasetsFailed, currentY);

  if (currentY > 250) { doc.addPage(); currentY = 20; }
  currentY = addReportTable('CreateQuery - Slow Datasets (>5s)', 
    [{ key: 'manufacturer', label: 'Manufacturer', format: 'manufacturer' }, { key: 'datasetId', label: 'ID' }, { key: 'avgMs', label: 'Avg', format: 'ms' }], 
    data.tables.slowCQ, currentY);

  doc.save(`JMeter_Analysis_${fileName.replace('.csv', '')}.pdf`);
}
