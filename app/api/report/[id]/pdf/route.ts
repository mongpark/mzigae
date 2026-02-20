import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { jsPDF } from "jspdf";

// TODO: Replace jsPDF with server-side HTML-to-PDF using Puppeteer or Playwright.
// Reason: Accurate layout, full CSS support, better for Pro reports, required for production scale.

const IS_PRO = false;

function formatKRW(value: number): string {
  if (!Number.isFinite(value)) return "—";
  if (value >= 100000000) return `${(value / 100000000).toFixed(1)}억원`;
  if (value >= 10000) return `${(value / 10000).toFixed(0)}만원`;
  return value.toLocaleString("ko-KR") + "원";
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const { data: report, error } = await supabase
    .from("reports")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error || !report) {
    return NextResponse.json({ error: "Report not found." }, { status: 404 });
  }

  if (!IS_PRO) {
    return NextResponse.json(
      { error: "PDF export is coming soon with Pro." },
      { status: 403 }
    );
  }

  const doc = new jsPDF();
  let y = 20;

  doc.setFontSize(18);
  doc.text("MZIGAE Market Analysis Report", 20, y);
  y += 10;

  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 20, y);
  y += 12;

  doc.setFontSize(12);
  doc.text("Market Summary", 20, y);
  y += 8;

  doc.setFontSize(10);
  doc.text(`Score: ${report.score}`, 20, y);
  y += 6;
  doc.text(`Risk: ${report.risk}`, 20, y);
  y += 6;
  doc.text(`Opportunity: ${report.opportunity}`, 20, y);
  y += 8;

  doc.text("What This Means", 20, y);
  y += 6;
  doc.text(report.summary ?? "", 20, y, { maxWidth: 170 });
  y += 16;

  if (report.avg_price != null && report.avg_price > 0) {
    doc.setFontSize(12);
    doc.text("Market Baseline", 20, y);
    y += 8;
    doc.setFontSize(10);
    doc.text(`Avg price: ${formatKRW(Number(report.avg_price))}`, 20, y);
    y += 6;
    doc.text(`Price std: ${formatKRW(Number(report.price_std ?? 0))}`, 20, y);
    y += 6;
    if (report.avg_ppm != null && report.avg_ppm > 0) {
      doc.text(`Avg ₩/㎡: ${Number(report.avg_ppm).toLocaleString()}`, 20, y);
      y += 6;
      doc.text(`₩/㎡ std: ${Number(report.ppm_std ?? 0).toLocaleString()}`, 20, y);
      y += 6;
    }
    y += 8;
  }

  doc.setFontSize(10);
  doc.text("Scores reflect overall market condition from your uploaded transactions.", 20, y);
  y += 8;

  const pdfBuffer = doc.output("arraybuffer");

  return new NextResponse(pdfBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="mzigae-report-${id}.pdf"`,
    },
  });
}
