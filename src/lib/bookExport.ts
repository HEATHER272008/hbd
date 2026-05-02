"use client";

import { jsPDF } from "jspdf";
import { getAllSongsFromDB } from "@/lib/songStore";
import {
  LETTER,
  TRAITS,
  FRIENDS,
  HIGHLIGHTS,
  GALLERY,
  SEED_WISHES,
  SEED_SONGS,
} from "@/lib/content";

// ---------- helpers ----------

function sanitizeForPDF(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x00-\x7F]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

async function urlToDataURL(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;

    const blob = await res.blob();

    return await new Promise((resolve) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result as string);
      fr.onerror = () => resolve(null);
      fr.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

// ---------- layout ----------
const PAGE_W = 148;
const PAGE_H = 210;
const M = 16;

const COLOR_BG: [number, number, number] = [18, 14, 24];
const COLOR_GOLD: [number, number, number] = [212, 175, 110];
const COLOR_TEXT: [number, number, number] = [240, 232, 220];
const COLOR_MUTED: [number, number, number] = [180, 168, 196];

// ---------- basic layout ----------
function fillBackground(doc: jsPDF) {
  doc.setFillColor(...COLOR_BG);
  doc.rect(0, 0, PAGE_W, PAGE_H, "F");
}

function drawFrame(doc: jsPDF) {
  doc.setDrawColor(...COLOR_GOLD);
  doc.setLineWidth(0.3);
  doc.rect(M - 6, M - 6, PAGE_W - 2 * (M - 6), PAGE_H - 2 * (M - 6));
}

function newPage(doc: jsPDF, pageNumber: number) {
  doc.addPage();
  fillBackground(doc);
  drawFrame(doc);

  doc.setFont("times", "italic");
  doc.setFontSize(9);
  doc.setTextColor(...COLOR_MUTED);
  doc.text(`— ${pageNumber} —`, PAGE_W / 2, PAGE_H - 8, { align: "center" });
}

function paragraphBlock(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxW: number
): number {
  doc.setFont("times", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...COLOR_TEXT);

  const lines = doc.splitTextToSize(sanitizeForPDF(text), maxW);
  lines.forEach((ln: string, i: number) => {
    doc.text(ln, x, y + i * 6);
  });

  return y + lines.length * 6;
}

// ---------- MAIN ----------
export async function generateBookPDF(extraWishes: string[] = []) {
  try {
    const doc = new jsPDF({
      unit: "mm",
      format: [PAGE_W, PAGE_H],
      orientation: "portrait",
    });

    // ---------- IMAGE PRELOAD ----------
    const allImageUrls = [
      ...GALLERY.map((g) => g.src),
      ...HIGHLIGHTS.map((h) => h.img),
    ];

    const imgMap: Record<string, string> = {};

    for (const url of allImageUrls) {
      const data = await urlToDataURL(url);
      if (data) imgMap[url] = data;
    }

    let page = 1;

    // ================= COVER =================
    fillBackground(doc);
    drawFrame(doc);

    doc.setFont("times", "italic");
    doc.setFontSize(28);
    doc.setTextColor(...COLOR_GOLD);
    doc.text("A Letter for Angela", PAGE_W / 2, 100, { align: "center" });

    // ================= LETTER =================
    newPage(doc, ++page);

    let y = 30;
    y = paragraphBlock(doc, LETTER.greeting, M, y, PAGE_W - 2 * M);

    for (const p of LETTER.body) {
      y += 4;
      y = paragraphBlock(doc, p, M, y, PAGE_W - 2 * M);
    }

    // ================= FRIENDS =================
    newPage(doc, ++page);

    let fy = 30;
    for (const f of FRIENDS) {
      fy = paragraphBlock(
        doc,
        `${f.name}: ${f.message}`,
        M,
        fy,
        PAGE_W - 2 * M
      );
      fy += 6;
    }

    // ================= GALLERY (NO CAPTIONS) =================
    newPage(doc, ++page);

    const size = 60;
    let gx = M;
    let gy = 30;

    for (const g of GALLERY) {
      const img = imgMap[g.src];

      if (img) {
        doc.addImage(img, "JPEG", gx, gy, size, size);
      } else {
        doc.rect(gx, gy, size, size);
      }

      gx += size + 5;

      if (gx > PAGE_W - size) {
        gx = M;
        gy += size + 10;
      }
    }

    // ================= HIGHLIGHTS (NO TITLES, NO CAPTIONS) =================
    for (const h of HIGHLIGHTS) {
      newPage(doc, ++page);

      const img = imgMap[h.img];

      const top = 30;
      const imgW = PAGE_W - 2 * M;
      const imgH = imgW * 0.85;

      if (img) {
        doc.addImage(img, "JPEG", M, top, imgW, imgH);
      } else {
        doc.rect(M, top, imgW, imgH);
      }
    }

    // ================= DOWNLOAD =================
    const pdfBlob = doc.output("blob");
    const url = URL.createObjectURL(pdfBlob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "A-Letter-for-Angela.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  } catch (err) {
    console.error("PDF ERROR:", err);
    alert("Something went wrong while generating the book.");
  }
}