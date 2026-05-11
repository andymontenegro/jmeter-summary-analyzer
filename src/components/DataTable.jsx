import React from 'react';
import { fmtManufacturer } from '../logic/analyzer.js';

/**
 * Reusable data table component.
 */
export function DataTable({ title, columns, rows, rowClassName }) {
  const formatValue = (val, format) => {
    if (val === undefined || val === null) return '-';
    if (format === 'manufacturer') return fmtManufacturer(val);
    if (format === 'percent') return `${val.toFixed(2)}%`;
    if (format === 'ms') return `${Math.round(val)}ms`;
    if (format === 'bytes') return val > 1024 * 1024 ? `${(val / (1024 * 1024)).toFixed(2)} MB` : `${(val / 1024).toFixed(1)} KB`;
    return val;
  };

  return (
    <div style={{ marginBottom: '3rem' }}>
      <h2 className="section-title">{title}</h2>
      <div className="table-wrapper">
        {rows.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No data available</div>
        ) : (
          <table>
            <thead>
              <tr>
                {columns.map(col => <th key={col.key}>{col.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className={rowClassName?.(row)}>
                  {columns.map(col => (
                    <td key={col.key}>{formatValue(row[col.key], col.format)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
