import { useCallback, useRef, useState } from "react";
import { toJpeg } from "html-to-image";
import { jsPDF } from "jspdf";

export function useInvoiceExport() {
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const exportToPdf = useCallback(async (invoiceNumber: string) => {
    const node = previewRef.current;
    if (!node) return;

    setIsExporting(true);
    setExportError(null);

    try {
      const dataUrl = await toJpeg(node, {
        quality: 0.85,
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#FFFFFF",
      });

      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgProps = pdf.getImageProperties(dataUrl);
      const renderedHeight = (imgProps.height * pageWidth) / imgProps.width;
      const finalHeight = Math.min(renderedHeight, pageHeight);

      pdf.addImage(dataUrl, "JPEG", 0, 0, pageWidth, finalHeight);
      pdf.save(`${invoiceNumber}.pdf`);
    } catch {
      setExportError(
        "Gagal mengekspor PDF. Silakan coba lagi beberapa saat."
      );
    } finally {
      setIsExporting(false);
    }
  }, []);

  return {
    previewRef,
    isExporting,
    exportError,
    exportToPdf,
  };
}
