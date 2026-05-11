import React, { useState } from 'react';
import { LABELS_TO_DATA_SOURCE_ID } from '../logic/datasets';

/**
 * A toggleable accordion component that displays the mapping between 
 * Dataset Names and their corresponding IDs.
 */
export function DatasetAccordion() {
  const [isOpen, setIsOpen] = useState(false);

  // Convert the mapping object to a sorted array of entries
  const mappingEntries = Object.entries(LABELS_TO_DATA_SOURCE_ID).sort((a, b) => a[0].localeCompare(b[0]));

  return (
    <div className="accordion-container" style={{ marginBottom: '3rem' }}>
      <button 
        className="accordion-trigger" 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>Dataset ID Reference Mapping</span>
        <span className={`arrow ${isOpen ? 'open' : ''}`}>▼</span>
      </button>
      
      {isOpen && (
        <div className="accordion-content">
          <div className="mapping-grid">
            {mappingEntries.map(([name, id]) => (
              <div key={id} className="mapping-item">
                <span className="mapping-id">ID {id}</span>
                <span className="mapping-name" title={name}>{name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
