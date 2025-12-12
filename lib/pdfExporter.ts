/**
 * High-Quality PDF Exporter for COPEC Datasheets
 * Uses html2canvas + jsPDF for accurate rendering
 */
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export interface PdfExportOptions {
    filename?: string;
    quality?: 'standard' | 'high' | 'print';
    pageFormat?: 'letter' | 'a4';
    onProgress?: (step: string, progress: number) => void;
}

const QUALITY_SETTINGS = {
    standard: { scale: 2, imageQuality: 0.8 },
    high: { scale: 3, imageQuality: 0.92 },
    print: { scale: 4, imageQuality: 1.0 },
};

const PAGE_DIMENSIONS = {
    letter: { width: 215.9, height: 279.4 }, // mm
    a4: { width: 210, height: 297 }, // mm
};

/**
 * Exports document pages to a high-quality PDF
 * @param pageElements - Array of HTMLElements representing each page
 * @param options - Export configuration
 */
export async function exportToPdf(
    pageElements: HTMLElement[],
    options: PdfExportOptions = {}
): Promise<Blob> {
    const {
        filename = 'copec-datasheet.pdf',
        quality = 'high',
        pageFormat = 'letter',
        onProgress,
    } = options;

    const qualityConfig = QUALITY_SETTINGS[quality];
    const pageDims = PAGE_DIMENSIONS[pageFormat];

    // Initialize PDF in portrait orientation
    const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: pageFormat,
    });

    const totalPages = pageElements.length;

    for (let i = 0; i < totalPages; i++) {
        const pageEl = pageElements[i];

        onProgress?.(`Rendering page ${i + 1} of ${totalPages}...`, ((i + 1) / totalPages) * 100);

        // Temporarily ensure the page is visible for rendering
        const originalDisplay = pageEl.style.display;
        pageEl.style.display = 'block';

        // Capture the page as a canvas
        const canvas = await html2canvas(pageEl, {
            scale: qualityConfig.scale,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
            logging: false,
        });

        // Restore original display
        pageEl.style.display = originalDisplay;

        // Convert canvas to image data
        const imgData = canvas.toDataURL('image/jpeg', qualityConfig.imageQuality);

        // Calculate dimensions to fit page while maintaining aspect ratio
        const imgWidth = pageDims.width;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        // Add new page for subsequent pages
        if (i > 0) {
            pdf.addPage();
        }

        // Add image to PDF, centered if smaller than page
        const yOffset = Math.max(0, (pageDims.height - imgHeight) / 2);
        pdf.addImage(imgData, 'JPEG', 0, yOffset, imgWidth, imgHeight);
    }

    onProgress?.('Generating PDF...', 100);

    // Return the PDF as a blob
    return pdf.output('blob');
}

/**
 * Downloads the PDF directly to the user's device
 */
export async function downloadPdf(
    pageElements: HTMLElement[],
    options: PdfExportOptions = {}
): Promise<void> {
    const blob = await exportToPdf(pageElements, options);
    const filename = options.filename || 'copec-datasheet.pdf';

    // Create download link
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * Opens PDF in a new tab for preview
 */
export async function previewPdf(
    pageElements: HTMLElement[],
    options: PdfExportOptions = {}
): Promise<void> {
    const blob = await exportToPdf(pageElements, options);
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
}
