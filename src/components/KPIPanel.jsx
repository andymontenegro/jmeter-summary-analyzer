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
      <KPICard title="Total CreateQuery" value={totalCQ} valueColor="var(--success-color)" />
      <KPICard title="100% Failed CQ" value={failedCQ} valueColor={failedCQ > 0 ? "var(--error-color)" : "inherit"} />
      <KPICard title="Mfg. No Success" value={noSuccessManufacturers} valueColor={noSuccessManufacturers > 0 ? "var(--error-color)" : "inherit"} />
      <KPICard 
        title="Largest (Avg. Bytes)" 
        value={largestByBytes ? `${fmtManufacturer(largestByBytes.manufacturer)}: ${formatBytes(largestByBytes.avgBytes)}` : '-'} 
      />
      <KPICard title="Top Repeated ID" items={topRepeated} countColor="#a855f7" />
      <KPICard title="Top Failing ID" items={topFailing} highlight={topFailing.length > 0} countColor="var(--error-color)" />
    </div>
  );
}
