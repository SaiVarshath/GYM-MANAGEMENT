'use client'

/**
 * Converts an array of objects to a CSV string.
 * @param data The array of objects to convert.
 * @returns The CSV string.
 */
function convertToCSV(data: any[]): string {
  if (!data || data.length === 0) {
    return '';
  }

  const keys = Object.keys(data[0]);
  const replacer = (key: string, value: any) => value === null ? '' : value;

  const header = keys.join(',');
  const rows = data.map(row =>
    keys.map(key => JSON.stringify(row[key], replacer)).join(',')
  );

  return [header, ...rows].join('\n');
}

/**
 * Triggers a file download in the browser.
 * @param data The array of objects to download as a CSV.
 * @param filename The name of the file to download.
 */
export function downloadAsCSV(data: any[], filename: string): void {
  const csvString = convertToCSV(data);
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
