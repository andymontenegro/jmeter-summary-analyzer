import React from 'react';

/**
 * Renders a single KPI card.
 * 
 * @param {string} title - The display label for the KPI.
 * @param {string|number} value - The main numeric or text value.
 * @param {Array} items - Optional list of items for ranked KPIs (e.g., Top Datasets).
 * @param {boolean} highlight - Whether to apply an error/highlight color.
 */
export function KPICard({ title, value, items = [], highlight = false }) {
  return (
    <div className={`kpi-card ${highlight ? 'highlight' : ''}`}>
      <div className="label">{title}</div>
      {items.length > 0 ? (
        <ul style={{ listStyle: 'none', marginTop: '0.5rem' }}>
          {items.map((item, i) => (
            <li key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>ID: {item.id}</span>
              <span style={{ fontWeight: 600 }}>{item.count}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="value">{value}</div>
      )}
    </div>
  );
}
