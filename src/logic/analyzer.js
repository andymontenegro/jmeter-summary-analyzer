import { LABELS_TO_DATA_SOURCE_ID } from './datasets';

/**
 * Regex for CreateQuery labels based on the project's root CSV:
 * "CreateQuery - {manufacturer} : {datasetId} - DatasetName:{datasetName}"
 * Example: "CreateQuery - abbvie : 20 - DatasetName:852"
 */
const CQ_RE = /^CreateQuery\s*-\s*(.+?)\s*:\s*(\d+)\s*-\s*DatasetName:(.+)$/;

/**
 * Regex for Home labels: "Home: {manufacturer}"
 * Example: "Home: abbvie"
 */
const HOME_RE = /^Home:\s*(.+)$/;

/**
 * Formats a manufacturer name for display.
 */
export function fmtManufacturer(name) {
  if (!name) return '';
  return name.trim().split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
}

/**
 * Extracts numeric error percentage from JMeter format (e.g. "100.000%").
 */
function parseErrorPct(val) {
  const n = parseFloat(String(val ?? '').replace('%', ''));
  return isNaN(n) ? 0 : n;
}

/**
 * Main analysis function.
 */
export function analyzeData(rows) {
  const cqRows = [];
  const homeRows = [];

  for (const row of rows) {
    const label = (row['Label'] ?? '').trim();
    if (!label || label === 'TOTAL') continue;

    const cqMatch = CQ_RE.exec(label);
    if (cqMatch) {
      cqRows.push({
        label: label,
        manufacturer: cqMatch[1].trim(),
        datasetId: cqMatch[2].trim(),
        datasetName: cqMatch[3].trim(),
        errorPct: parseErrorPct(row['Error %']),
        avgMs: parseFloat(row['Average']) || 0,
        avgBytes: parseFloat(row['Avg. Bytes']) || 0,
        samples: parseInt(row['# Samples'], 10) || 0,
      });
      continue;
    }

    const homeMatch = HOME_RE.exec(label);
    if (homeMatch) {
      homeRows.push({
        label: label,
        manufacturer: homeMatch[1].trim(),
        errorPct: parseErrorPct(row['Error %']),
        avgMs: parseFloat(row['Average']) || 0,
        samples: parseInt(row['# Samples'], 10) || 0,
      });
    }
  }

  const byMfg = cqRows.reduce((acc, r) => {
    (acc[r.manufacturer] ??= []).push(r);
    return acc;
  }, {});

  // --- KPIs ---
  const totalCQ = cqRows.length;
  const failedCQ = cqRows.filter(r => r.errorPct === 100).length;

  const noSuccessManufacturers = Object.entries(byMfg).filter(([m, rs]) => 
    rs.length > 0 && rs.every(r => r.errorPct === 100)
  ).length;

  const idCounts = {};
  cqRows.forEach(r => idCounts[r.datasetId] = (idCounts[r.datasetId] ?? 0) + 1);
  const topRepeated = Object.entries(idCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id, count]) => {
      const sample = cqRows.find(r => r.datasetId === id);
      return { id, count, name: sample?.datasetName ?? '' };
    });

  const failCounts = {};
  cqRows.filter(r => r.errorPct === 100).forEach(r => {
    failCounts[r.datasetId] = (failCounts[r.datasetId] ?? 0) + 1;
  });
  const topFailing = Object.entries(failCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id, count]) => {
      const sample = cqRows.find(r => r.datasetId === id);
      return { id, count, name: sample?.datasetName ?? '' };
    });

  const largestByBytes = cqRows.length 
    ? [...cqRows].sort((a, b) => b.avgBytes - a.avgBytes)[0] 
    : null;

  // --- Tables ---
  const createQueryFails = cqRows
    .filter(r => r.errorPct === 100)
    .sort((a, b) => a.manufacturer.localeCompare(b.manufacturer));

  const slowCQ = cqRows
    .filter(r => r.avgMs > 5000)
    .sort((a, b) => b.avgMs - a.avgMs);

  const allDatasetsFailed = Object.entries(byMfg)
    .filter(([m, rs]) => rs.length > 0 && rs.every(r => r.errorPct === 100))
    .map(([m, rs]) => ({
      manufacturer: m,
      failedCount: rs.length
    }))
    .sort((a, b) => a.manufacturer.localeCompare(b.manufacturer));

  const homeFails = homeRows
    .filter(r => r.errorPct === 100)
    .sort((a, b) => a.manufacturer.localeCompare(b.manufacturer));

  const homeFailsSet = new Set(homeFails.map(r => r.manufacturer));

  // Home Failed + at least one CreateQuery Failed
  const homeFailedDatasetsFailed = Object.entries(byMfg)
    .filter(([m, rs]) => homeFailsSet.has(m) && rs.some(r => r.errorPct === 100))
    .map(([m, rs]) => ({
      manufacturer: m,
      failedCount: rs.filter(r => r.errorPct === 100).length,
      totalCount: rs.length
    }))
    .sort((a, b) => a.manufacturer.localeCompare(b.manufacturer));

  // Home Failed + ALL CreateQuery Succeeded
  const homeFailedDatasetsSuccess = Object.entries(byMfg)
    .filter(([m, rs]) => homeFailsSet.has(m) && rs.every(r => r.errorPct < 100))
    .map(([m, rs]) => ({
      manufacturer: m,
      successCount: rs.length,
      totalCount: rs.length
    }))
    .sort((a, b) => a.manufacturer.localeCompare(b.manufacturer));

  return {
    kpis: {
      totalCQ,
      failedCQ,
      noSuccessManufacturers,
      topRepeated,
      topFailing,
      largestByBytes,
    },
    tables: {
      createQueryFails,
      homeFails,
      homeFailedDatasetsFailed,
      homeFailedDatasetsSuccess,
      allDatasetsFailed,
      slowCQ,
    },
  };
}
