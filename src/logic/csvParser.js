import Papa from 'papaparse';

// Parses a CSV File and returns a promise resolving to an array of row objects.
export function parseCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: false,
      complete: ({ data }) => resolve(data),
      error: reject,
    });
  });
}
