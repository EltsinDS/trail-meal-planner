import type { MealKey, MenuDay, ProductLine } from "@/src/app/types/layout";
import { calculateShoppingSummary } from "@/src/app/utils/calcShopping";
import { pdfFormat, type PdfLanguage } from "./pdfLocale";
import { slugify } from "@/src/app/utils/slugify";

const FONT_FILE = "Roboto-Regular.ttf";
const FONT_NAME = "Roboto";
const PAGE_MARGIN = 14;
export type LayoutPdfData = {
  name: string;
  people: number;
  days: number;
  patternLength: number;
  menus: MenuDay[];
  extraProducts: ProductLine[];
};

type PdfDoc = {
  internal: { pageSize: { getWidth: () => number; getHeight: () => number } };
  addPage: () => void;
  addFileToVFS: (fileName: string, data: string) => void;
  addFont: (postScriptName: string, fontName: string, fontStyle: string) => void;
  setFont: (fontName: string, fontStyle: string) => void;
  setFontSize: (size: number) => void;
  text: (text: string | string[], x: number, y: number) => void;
  splitTextToSize: (text: string, maxWidth: number) => string[];
  save: (filename: string) => void;
  lastAutoTable?: { finalY: number };
};

let fontBinary: string | null = null;

async function loadFontBinary() {
  if (fontBinary) return fontBinary;

  const response = await fetch(`/fonts/${FONT_FILE}`);
  if (!response.ok) {
    throw new Error("Не удалось загрузить шрифт для PDF");
  }

  const buffer = await response.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  fontBinary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");
  return fontBinary;
}

async function createDocument() {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" }) as unknown as PdfDoc;
  const binary = await loadFontBinary();
  doc.addFileToVFS(FONT_FILE, binary);
  doc.addFont(FONT_FILE, FONT_NAME, "normal");
  doc.setFont(FONT_NAME, "normal");
  return doc;
}

function tableDefaults() {
  return {
    styles: { font: FONT_NAME, fontStyle: "normal" as const, fontSize: 9, cellPadding: 2 },
    headStyles: {
      font: FONT_NAME,
      fontStyle: "normal" as const,
      fontSize: 9,
      fillColor: [255, 255, 255] as [number, number, number],
      textColor: [33, 37, 41] as [number, number, number],
      lineWidth: 0.1,
      lineColor: [206, 212, 218] as [number, number, number],
    },
    margin: { left: PAGE_MARGIN, right: PAGE_MARGIN },
  };
}

function addHeading(doc: PdfDoc, text: string, y: number, size = 14) {
  doc.setFontSize(size);
  doc.text(text, PAGE_MARGIN, y);
  return y + (size >= 14 ? 8 : 6);
}

function addParagraph(doc: PdfDoc, text: string, y: number) {
  doc.setFontSize(10);
  const lines = doc.splitTextToSize(text, doc.internal.pageSize.getWidth() - PAGE_MARGIN * 2);
  doc.text(lines, PAGE_MARGIN, y);
  return y + lines.length * 5 + 2;
}

function startNewPage(doc: PdfDoc) {
  doc.addPage();
  return PAGE_MARGIN;
}

function getTableEndY(doc: PdfDoc, fallbackY: number) {
  return doc.lastAutoTable?.finalY ?? fallbackY;
}

function buildDayRows(menu: MenuDay, people: number, copy: ReturnType<typeof pdfFormat>) {
  const rows: string[][] = [];

  for (const meal of ["breakfast", "lunch", "dinner"] as MealKey[]) {
    for (const line of menu[meal]) {
      if (!line.name.trim()) continue;
      rows.push([
        copy.meals[meal],
        line.name,
        copy.quantity(line.perPerson),
        line.unit?.trim() || "—",
        copy.quantity(line.perPerson * people, line.unit),
      ]);
    }
  }

  return rows;
}

function pdfFileName(name: string) {
  const base = slugify(name) || "raskladka";
  const date = new Date().toISOString().slice(0, 10);
  return `raskladka-${base}-${date}.pdf`;
}

export async function exportLayoutPdf(data: LayoutPdfData, language: PdfLanguage = "ru") {
  const copy = pdfFormat(language, language === "ru" ? "ru-RU" : "en-GB");
  const autoTable = (await import("jspdf-autotable")).default;
  const doc = await createDocument();
  const summary = calculateShoppingSummary(
    {
      patternLength: data.patternLength,
      menus: data.menus,
      extraProducts: data.extraProducts,
    },
    data.people,
    data.days,
  );

  let y = PAGE_MARGIN;

  y = addHeading(doc, data.name, y, 16);
  y = addParagraph(
    doc,
    `${copy.trip(data.people, data.days)} ${copy.date.format(new Date())}`,
    y,
  );
  y = addParagraph(
    doc,
    `${copy.repetition}: ${summary.repeats.map((n, i) => `${copy.menu} ${i+1} — ${n}×`).join(", ")}`,
    y,
  );
  y += 4;

  for (let dayIndex = 0; dayIndex < data.days; dayIndex++) {
    const menuIndex = summary.menuIndexForTripDay[dayIndex];
    const menu = data.menus[menuIndex];
    if (!menu) continue;
    const tableNumber = dayIndex + 1;
    const rows = buildDayRows(menu, data.people, copy);

    if (dayIndex > 0) {
      y = startNewPage(doc);
    }

    y = addHeading(doc, copy.day(tableNumber), y, 12);

    autoTable(doc, {
      ...tableDefaults(),
      startY: y,
      head: [copy.headers],
      body: rows.length > 0 ? rows : [["—", copy.emptyDay, "—", "—", "—"]],
      theme: "grid",
    });

    y = getTableEndY(doc, y);
  }

  y = startNewPage(doc);
  y = addHeading(doc, copy.heading, y, 13);
  y = addParagraph(doc, copy.description, y);

  autoTable(doc, {
    ...tableDefaults(),
    startY: y,
    head: [copy.summary],
    body:
      summary.totalsByName.length > 0
        ? summary.totalsByName.map((row) => [
            row.name,
            row.unit?.trim() || "—",
            copy.quantity(row.total, row.unit),
          ])
        : [[copy.emptyTrip, "—", "—"]],
    theme: "striped",
  });

  doc.save(pdfFileName(data.name));
}
