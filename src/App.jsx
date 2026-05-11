import React, { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { KPIPanel } from './components/KPIPanel';
import { DataTable } from './components/DataTable';
import { DatasetAccordion } from './components/DatasetAccordion';
import { parseCSV } from './logic/csvParser';
import { analyzeData } from './logic/analyzer';
import { generatePDF } from './logic/pdfGenerator';

/**
 * Main application component.
 * Orchestrates file loading, data analysis, and result rendering.
 */
function App() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState('');

  /**
   * Handles the selection of a CSV file.
   * Parses the file and triggers the analysis logic.
   */
  const handleFileSelect = async (file) => {
    setIsLoading(true);
    setFileName(file.name);
    try {
      const rows = await parseCSV(file);
      const results = analyzeData(rows);
      setData(results);
    } catch (error) {
      console.error("Error parsing CSV:", error);
      alert("Failed to parse CSV file. Please ensure it is a valid JMeter Aggregate Report.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>JMeter Functional Analyzer</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Identify failing datasets and performance bottlenecks in your functional tests.
        </p>
      </header>

      <FileUpload 
        onFileSelect={handleFileSelect} 
        isLoading={isLoading} 
        currentFile={fileName} 
      />

      {data && (
        <>
          <KPIPanel kpis={data.kpis} />

          <div className="actions-bar">
            <button className="btn-export" onClick={() => generatePDF(data, fileName)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              Export to PDF
            </button>
          </div>

          <DatasetAccordion />

          <DataTable 
            title="CreateQuery - Failing Datasets (100% Error)"
            columns={[
              { key: 'manufacturer', label: 'Manufacturer', format: 'manufacturer' },
              { key: 'datasetId', label: 'Dataset ID' },
              { key: 'datasetName', label: 'Dataset Name' },
              { key: 'errorPct', label: 'Error %', format: 'percent' },
              { key: 'samples', label: 'Samples' }
            ]}
            rows={data.tables.createQueryFails}
          />

          <DataTable 
            title="Home Page - Failing Requests (100% Error)"
            columns={[
              { key: 'manufacturer', label: 'Manufacturer', format: 'manufacturer' },
              { key: 'errorPct', label: 'Error %', format: 'percent' },
              { key: 'samples', label: 'Samples' }
            ]}
            rows={data.tables.homeFails}
          />

          <DataTable 
            title="Home Failed + At Least One CreateQuery Failed"
            columns={[
              { key: 'manufacturer', label: 'Manufacturer', format: 'manufacturer' },
              { key: 'failedCount', label: 'Failed Datasets' },
              { key: 'totalCount', label: 'Total Datasets' }
            ]}
            rows={data.tables.homeFailedDatasetsFailed}
          />

          <DataTable 
            title="Home Failed + All CreateQuery Succeeded"
            columns={[
              { key: 'manufacturer', label: 'Manufacturer', format: 'manufacturer' },
              { key: 'successCount', label: 'Successful Datasets' },
              { key: 'totalCount', label: 'Total Datasets' }
            ]}
            rows={data.tables.homeFailedDatasetsSuccess}
          />

          <DataTable 
            title="Manufacturers - All Datasets Failed"
            columns={[
              { key: 'manufacturer', label: 'Manufacturer', format: 'manufacturer' },
              { key: 'failedCount', label: 'Total Failed Datasets' }
            ]}
            rows={data.tables.allDatasetsFailed}
          />

          <DataTable 
            title="CreateQuery - Slow Datasets (Avg > 5s)"
            columns={[
              { key: 'manufacturer', label: 'Manufacturer', format: 'manufacturer' },
              { key: 'datasetId', label: 'Dataset ID' },
              { key: 'datasetName', label: 'Dataset Name' },
              { key: 'avgMs', label: 'Average', format: 'ms' },
              { key: 'samples', label: 'Samples' }
            ]}
            rows={data.tables.slowCQ}
            rowClassName={(row) => 'row-slow'}
          />
        </>
      )}
    </div>
  );
}

export default App;
