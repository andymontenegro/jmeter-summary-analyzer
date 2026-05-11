import React, { useRef, useState } from 'react';

/**
 * Handles CSV file selection and drag-and-drop.
 */
export function FileUpload({ onFileSelect, isLoading, currentFile }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (file?.name.toLowerCase().endsWith('.csv')) {
      onFileSelect(file);
    }
  };

  return (
    <div 
      className="upload-container"
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleFile(e.dataTransfer.files[0]); }}
      onClick={() => inputRef.current.click()}
      style={{ borderStyle: isDragging ? 'solid' : 'dashed' }}
    >
      <input 
        type="file" 
        className="hidden-input" 
        ref={inputRef} 
        accept=".csv"
        onChange={(e) => handleFile(e.target.files[0])}
      />
      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{isLoading ? '⏳' : currentFile ? '✅' : '📁'}</div>
      <p>{isLoading ? 'Analyzing...' : currentFile ? `File: ${currentFile}` : 'Select or drop JMeter CSV file'}</p>
      {!isLoading && <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>Aggregate Report (.csv)</p>}
    </div>
  );
}
