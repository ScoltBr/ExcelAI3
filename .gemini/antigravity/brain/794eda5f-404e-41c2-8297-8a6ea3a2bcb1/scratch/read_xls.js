import * as XLSX from 'xlsx';
import * as fs from 'fs';

const filePath = process.argv[2];
if (!filePath) {
  console.error('Please provide a file path');
  process.exit(1);
}

try {
  const buffer = fs.readFileSync(filePath);
  const workbook = XLSX.read(buffer, { type: 'buffer' });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];

  const json = XLSX.utils.sheet_to_json(worksheet, {
    defval: null,
  });

  const columns = json.length > 0 ? Object.keys(json[0]) : [];

  console.log(JSON.stringify({
    filename: filePath.split(/[\\/]/).pop(),
    rowCount: json.length,
    columns: columns,
    preview: json.slice(0, 5)
  }, null, 2));
} catch (err) {
  console.error('Error reading file:', err.message);
  process.exit(1);
}
