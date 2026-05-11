import * as XLSX from "xlsx";

export type ParsedPreview = {
  columns: string[];
  rows: Record<string, string | number | null>[];
  allRows: Record<string, string | number | null>[];
  rowCount: number;
  filename: string;
};

export async function parseSpreadsheetFile(file: File): Promise<ParsedPreview> {
  const buffer = await file.arrayBuffer();
  // cellDates:true makes XLSX convert date serials to JS Date strings automatically
  const workbook = XLSX.read(buffer, { type: "array", cellDates: true, cellText: false });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];

  // raw:false forces XLSX to format dates and numbers as displayable strings
  const json = XLSX.utils.sheet_to_json<Record<string, string | number | null>>(worksheet, {
    defval: null,
    raw: false, // KEY FIX: formats Excel values as text (dates, times, etc.)
  });

  const columns = json.length > 0 ? Object.keys(json[0]) : [];

  return {
    columns,
    rows: json.slice(0, 10),
    allRows: json,
    rowCount: json.length,
    filename: file.name,
  };
}

export function inferColumnType(values: Array<string | number | null>, columnName?: string) {
  const nonNull = values.filter((v) => v !== null && v !== "");
  if (nonNull.length === 0) return "vazio";
  const asText = nonNull.map((v) => String(v));

  // Check column name first for fast, reliable detection
  const colLower = (columnName || "").toLowerCase();
  if (colLower.includes("atend") || colLower.includes("operador") || colLower.includes("agent")) return "atendente";
  if (colLower.includes("fila") || colLower.includes("queue")) return "fila";
  if (colLower.includes("status")) return "status";

  // Detect datetime strings like "2024-01-15 08:30:00" or "15/01/2024 08:30"
  const dateCount = asText.filter(
    (v) =>
      /^\d{4}-\d{2}-\d{2}/.test(v) ||
      /^\d{2}\/\d{2}\/\d{4}/.test(v) ||
      /^\d{2}\/\d{2}\/\d{4}\s\d{2}:\d{2}/.test(v),
  ).length;
  
  // Detect durations like "00:05:22" or "1:23:45"
  const durationCount = asText.filter((v) => /^\d{1,2}:\d{2}:\d{2}$/.test(v)).length;
  
  const moneyCount = asText.filter((v) => /R\$|\$|€/.test(v)).length;
  const percentCount = asText.filter((v) => /%/.test(v)).length;
  const numberCount = asText.filter((v) => !Number.isNaN(Number(v.replace(",", ".")))).length;

  if (dateCount / nonNull.length > 0.5) return "data";
  if (durationCount / nonNull.length > 0.5) return "duração";
  if (moneyCount / nonNull.length > 0.4) return "monetário";
  if (percentCount / nonNull.length > 0.4) return "percentual";
  if (numberCount / nonNull.length > 0.8) return "numérico";
  
  return "categoria";
}

export function durationToSeconds(duration: string | number | null): number {
  if (duration == null) return 0;
  
  const str = String(duration).trim();
  
  // Handle HH:MM:SS or MM:SS string format
  const timeParts = str.split(":");
  if (timeParts.length === 3) {
    return parseInt(timeParts[0]) * 3600 + parseInt(timeParts[1]) * 60 + parseInt(timeParts[2]);
  } else if (timeParts.length === 2) {
    return parseInt(timeParts[0]) * 60 + parseInt(timeParts[1]);
  }
  
  // Handle Excel decimal fraction (e.g. 0.003472 = 5 minutes as fraction of a day)
  const num = Number(str);
  if (!isNaN(num) && num > 0 && num < 1) {
    return Math.round(num * 86400); // convert fraction of day to seconds
  }
  
  return isNaN(num) ? 0 : num;
}
