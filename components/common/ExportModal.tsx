/**
 * Export Modal Component
 * Modal for PDF export options and progress
 */
import React, { useState } from 'react';
import { X, FileDown, Settings, Loader2, Check, AlertCircle } from 'lucide-react';
import { PdfExportOptions } from '../../lib/pdfExporter';

interface ExportModalProps {
    isOpen: boolean;
    onClose: () => void;
    onExport: (options: PdfExportOptions) => Promise<void>;
    productTitle: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({
    isOpen,
    onClose,
    onExport,
    productTitle,
}) => {
    const [quality, setQuality] = useState<'standard' | 'high' | 'print'>('high');
    const [pageFormat, setPageFormat] = useState<'letter' | 'a4'>('letter');
    const [isExporting, setIsExporting] = useState(false);
    const [progress, setProgress] = useState('');
    const [exportError, setExportError] = useState<string | null>(null);
    const [exportSuccess, setExportSuccess] = useState(false);

    const generateFilename = () => {
        const sanitized = productTitle
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .replace(/\s+/g, '-')
            .slice(0, 50);
        return `copec-ficha-${sanitized || 'datasheet'}.pdf`;
    };

    const handleExport = async () => {
        setIsExporting(true);
        setProgress('Preparing document...');
        setExportError(null);
        setExportSuccess(false);

        try {
            await onExport({
                filename: generateFilename(),
                quality,
                pageFormat,
                onProgress: (step, _percent) => {
                    setProgress(step);
                },
            });
            setExportSuccess(true);
            setProgress('Export complete!');

            // Auto-close after success
            setTimeout(() => {
                onClose();
                setExportSuccess(false);
                setProgress('');
            }, 2000);
        } catch (err) {
            setExportError(err instanceof Error ? err.message : 'Export failed');
        } finally {
            setIsExporting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-slate-50 to-blue-50">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-500 rounded-lg">
                            <FileDown size={20} className="text-white" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-800">Export to PDF</h2>
                            <p className="text-xs text-gray-500">High-quality print-ready document</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        disabled={isExporting}
                        className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-5">
                    {/* Filename Preview */}
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <span className="text-[10px] uppercase tracking-wide text-gray-400">Filename</span>
                        <p className="text-sm font-medium text-gray-700 truncate">{generateFilename()}</p>
                    </div>

                    {/* Quality Selection */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-1 text-xs font-medium text-gray-700">
                            <Settings size={12} />
                            Export Quality
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                { value: 'standard', label: 'Standard', desc: 'Smaller file' },
                                { value: 'high', label: 'High', desc: 'Recommended' },
                                { value: 'print', label: 'Print', desc: 'Best quality' },
                            ].map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => setQuality(option.value as typeof quality)}
                                    disabled={isExporting}
                                    className={`p-3 rounded-lg border-2 transition-all text-center disabled:opacity-50
                    ${quality === option.value
                                            ? 'border-blue-500 bg-blue-50'
                                            : 'border-gray-200 hover:border-gray-300'}`}
                                >
                                    <span className="block text-sm font-medium text-gray-700">{option.label}</span>
                                    <span className="block text-[10px] text-gray-400">{option.desc}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Page Format */}
                    <div className="space-y-2">
                        <label className="text-xs font-medium text-gray-700">Page Format</label>
                        <div className="grid grid-cols-2 gap-2">
                            {[
                                { value: 'letter', label: 'Letter', desc: '8.5" × 11"' },
                                { value: 'a4', label: 'A4', desc: '210 × 297mm' },
                            ].map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => setPageFormat(option.value as typeof pageFormat)}
                                    disabled={isExporting}
                                    className={`p-3 rounded-lg border-2 transition-all text-center disabled:opacity-50
                    ${pageFormat === option.value
                                            ? 'border-blue-500 bg-blue-50'
                                            : 'border-gray-200 hover:border-gray-300'}`}
                                >
                                    <span className="block text-sm font-medium text-gray-700">{option.label}</span>
                                    <span className="block text-[10px] text-gray-400">{option.desc}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Progress/Error/Success */}
                    {(progress || exportError || exportSuccess) && (
                        <div
                            className={`p-3 rounded-lg flex items-center gap-3 ${exportError
                                ? 'bg-red-50 text-red-700'
                                : exportSuccess
                                    ? 'bg-green-50 text-green-700'
                                    : 'bg-blue-50 text-blue-700'
                                }`}
                        >
                            {isExporting && <Loader2 size={16} className="animate-spin" />}
                            {exportError && <AlertCircle size={16} />}
                            {exportSuccess && <Check size={16} />}
                            <span className="text-sm">{exportError || progress}</span>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
                    <button
                        onClick={onClose}
                        disabled={isExporting}
                        className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleExport}
                        disabled={isExporting}
                        className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                        {isExporting ? (
                            <>
                                <Loader2 size={16} className="animate-spin" />
                                Exporting...
                            </>
                        ) : (
                            <>
                                <FileDown size={16} />
                                Export PDF
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};
