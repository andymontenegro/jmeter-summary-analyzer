import React from 'react';

/**
 * Renders a single KPI card.
 * 
 * @param {string} title - The display label for the KPI.
 * @param {string|number} value - The main numeric or text value.
 * @param {Array} items - Optional list of items for ranked KPIs (e.g., Top Datasets).
 * @param {boolean} highlight - Whether to apply an error/highlight color.
 * @param {string} countColor - Optional CSS color for the count value in lists.
 * @param {string} valueColor - Optional CSS color for the main numeric value.
 */
export function KPICard({ title, value, items = [], highlight = false, countColor, valueColor }) {
  return (
    <div className={`kpi-card ${highlight ? 'highlight' : ''}`}>
      <div className="label">{title}</div>
      {items.length > 0 ? (
        <ul style={{ listStyle: 'none', marginTop: '0.5rem' }}>
          {items.map((item, i) => (
            <li key={i} style={{ display: 'flex', flexDirection: 'column', marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>ID: {item.id}</span>
                <span style={{ fontWeight: 600, color: countColor || 'inherit' }}>{item.count}</span>
              </div>
              {item.name && (
                <div 
                  title={item.name} 
                  style={{ 
                    fontSize: '0.7rem', 
                    color: 'var(--text-secondary)', 
                    opacity: 0.7,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    marginTop: '2px'
                  }}
                >
                  {item.name}
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="value" style={{ color: valueColor || 'inherit' }}>{value}</div>
      )}
    </div>
  );
}
