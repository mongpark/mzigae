import Papa from "papaparse";

export interface ParsedRow {
  price: number;
  rent: number | null;
  date: string;
  area?: number;
  [key: string]: string | number | null | undefined;
}

const REQUIRED_STANDARD = ["price", "rent", "date"] as const;

function decodeFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const buf = reader.result as ArrayBuffer;
      let text: string;

      try {
        text = new TextDecoder("utf-8").decode(buf);
        if (looksGarbled(text)) {
          text = new TextDecoder("euc-kr").decode(buf);
        }
      } catch {
        text = new TextDecoder("euc-kr").decode(buf);
      }
      resolve(text);
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsArrayBuffer(file);
  });
}

function looksGarbled(text: string): boolean {
  return /\uFFFD/.test(text.slice(0, 2000)) || text.slice(0, 200).includes("\u0000");
}

function findMolitHeaderLine(lines: string[]): number {
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('"NO","시군구"')) return i;
    if (
      line.includes("거래금액(만원)") &&
      line.includes("계약년월") &&
      line.includes("계약일")
    ) {
      return i;
    }
  }
  return -1;
}

function isMolitFormat(text: string): boolean {
  return (
    text.includes("거래금액(만원)") ||
    text.includes("아파트(매매)") ||
    text.includes("시군구")
  );
}

function parseMolitRows(text: string): ParsedRow[] {
  const lines = text.split(/\r?\n/);
  const headerIdx = findMolitHeaderLine(lines);
  if (headerIdx < 0) {
    throw new Error("MOLIT header not found. Ensure file is 아파트(매매)_실거래가 CSV.");
  }

  const csvFromHeader = lines.slice(headerIdx).join("\n");
  const parsed = Papa.parse(csvFromHeader, {
    header: true,
    skipEmptyLines: true,
  });

  const data = parsed.data as Record<string, string>[];
  const headers = data.length > 0 ? Object.keys(data[0]) : [];

  const priceKey = headers.find((h) => h.includes("거래금액"));
  const yearMonthKey = headers.find((h) => h.includes("계약년월"));
  const dayKey = headers.find((h) => h.includes("계약일"));
  const areaKey = headers.find((h) => h.includes("전용면적"));

  if (!priceKey || !yearMonthKey) {
    throw new Error("MOLIT columns 거래금액(만원), 계약년월 not found.");
  }

  const rows: ParsedRow[] = [];
  for (const row of data) {
    const priceStr = String(row[priceKey] ?? "").replace(/,/g, "").trim();
    const priceNum = parseFloat(priceStr);
    if (isNaN(priceNum) || priceNum <= 0) continue;

    const month = String(row[yearMonthKey] ?? "").trim();
    const day = dayKey ? String(row[dayKey] ?? "").trim() : "01";
    const date = formatMolitDate(month, day);
    if (!date) continue;

    const area = areaKey
      ? parseFloat(String(row[areaKey] ?? "").replace(/,/g, ""))
      : undefined;

    rows.push({
      price: priceNum * 10000,
      rent: null,
      date,
      area: isNaN(area as number) ? undefined : (area as number),
      ...row,
    });
  }
  return rows;
}

function formatMolitDate(month: string, day: string): string | null {
  if (!month || month.length < 6) return null;
  const yyyy = month.slice(0, 4);
  const mm = month.slice(4, 6);
  const dd = day.padStart(2, "0").slice(0, 2);
  return `${yyyy}-${mm}-${dd}`;
}

function parseStandardRows(text: string): ParsedRow[] {
  const parsed = Papa.parse(text, {
    header: true,
    skipEmptyLines: true,
  });

  const data = parsed.data as Record<string, string>[];
  const headers = data.length > 0 ? Object.keys(data[0]) : [];

  const missing = REQUIRED_STANDARD.filter(
    (col) => !headers.some((h) => h.toLowerCase() === col.toLowerCase())
  );
  if (missing.length > 0) {
    throw new Error(`Missing required columns: ${missing.join(", ")}`);
  }

  const rows: ParsedRow[] = data
    .map((row) => {
      const priceKey = headers.find((h) => h.toLowerCase() === "price")!;
      const rentKey = headers.find((h) => h.toLowerCase() === "rent")!;
      const dateKey = headers.find((h) => h.toLowerCase() === "date")!;

      const price = parseFloat(String(row[priceKey]).replace(/,/g, ""));
      const rent = parseFloat(String(row[rentKey]).replace(/,/g, ""));
      const date = String(row[dateKey] || "").trim();

      if (isNaN(price) || !date) return null;

      return {
        price,
        rent: isNaN(rent) ? null : rent,
        date,
        ...row,
      } as ParsedRow;
    })
    .filter((r): r is ParsedRow => r !== null);

  return rows;
}

export async function parseCSV(file: File): Promise<ParsedRow[]> {
  const text = await decodeFileAsText(file);

  if (isMolitFormat(text)) {
    return parseMolitRows(text);
  }

  return parseStandardRows(text);
}
