export function getWishFileType({ name, type }) {
  // Browsers may report a vendor-specific or empty MIME type for XLSX files.
  if (
    /\.xlsx$/i.test(name) ||
    type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
    type === 'application/wps-office.xlsx'
  ) {
    return 'xlsx';
  }

  if (type === 'text/csv' || type === 'application/vnd.ms-excel' || type === 'text/comma-separated-values') {
    return 'csv';
  }

  return null;
}
