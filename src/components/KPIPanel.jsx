import React from 'react';
import { KPICard } from './KPICard.jsx';
import { fmtManufacturer } from '../logic/analyzer.js';

/**
 * Panel that displays the primary KPIs of the analysis.
 */
export function KPIPanel({ kpis }) {
  const { totalCQ, failedCQ, noSuccessManufacturers, topRepeated, topFailing, largestByBytes } = kpis;

  const formatBytes = (bytes) => {
    if (!bytes) return '0 B';
    return bytes > 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(2)} MB` : `${(bytes / 1024).toFixed(1)} KB`;
  };

  return (
    <div className="kpi-panel">
      <KPICard title="Total CreateQuery" value={totalCQ} />
      <KPICard title="100% Failed CQ" value={failedCQ} highlight={failedCQ > 0} />
      <KPICard title="Mfg. No Success" value={noSuccessManufacturers} highlight={noSuccessManufacturers > 0} />
      <KPICard title="Top Repeated ID" items={topRepeated} />
      <KPICard title="Top Failing ID" items={topFailing} highlight={topFailing.length > 0} />
      <KPICard 
        title="Largest (Avg. Bytes)" 
        value={largestByBytes ? `${fmtManufacturer(largestByBytes.manufacturer)}: ${formatBytes(largestByBytes.avgBytes)}` : '-'} 
      />
    </div>
  );
}
