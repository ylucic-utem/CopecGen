/**
 * CopecGen Datasheet Designer
 * Main Application Component - Refactored
 * 
 * Features:
 * - Modular editor with collapsible sections
 * - High-quality PDF export with html2canvas + jsPDF
 * - State persistence with Zustand (Local Storage)
 * - Import/Export JSON data
 */
import React, { useRef, useState } from 'react';
import { EditorPanel } from './components/EditorPanel';
import { PageDesignEditor } from './components/editor/PageDesignEditor';
import { DocumentPreview, DocumentPreviewHandle } from './components/DocumentPreview';
import { ExportModal } from './components/common';
import { downloadPdf, PdfExportOptions } from './lib/pdfExporter';
import { useDatasheetStore } from './hooks/useDatasheetStore';
import {
  FileDown,
  Download,
  Upload,
  LayoutTemplate,
  Printer,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RotateCcw,
  Eye
} from 'lucide-react';

const App: React.FC = () => {
  // Use global store for state and actions
  const {
    data,
    styleConfig,
    setData,
    setStyleConfig,
    importFromJson,
    exportToJson,
    resetData,
    resetStyleConfig
  } = useDatasheetStore();

  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [zoom, setZoom] = useState(100);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<DocumentPreviewHandle>(null);

  // Zoom controls
  const handleZoomIn = () => setZoom(prev => Math.min(150, prev + 10));
  const handleZoomOut = () => setZoom(prev => Math.max(50, prev - 10));
  const handleZoomReset = () => setZoom(100);

  // PDF Export
  const handleExportPdf = async (options: PdfExportOptions) => {
    if (!previewRef.current) return;

    const pageElements = previewRef.current.getPageElements();
    if (pageElements.length === 0) {
      throw new Error('No pages found to export');
    }

    await downloadPdf(pageElements, options);
  };

  // Browser print (fallback)
  const handlePrint = () => {
    window.print();
  };

  // JSON Export
  const handleExportJson = () => {
    const exportData = exportToJson();
    const dataStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    // Format filename safely
    const safeTitle = (data.title || 'untitled').replace(/[^a-z0-9]/gi, '-').toLowerCase();
    link.download = `datasheet-${safeTitle}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // JSON Import
  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (json.data && json.styleConfig) {
          importFromJson(json);
        } else {
          alert('Invalid JSON format. Expected {data, styleConfig}');
        }
      } catch (err) {
        console.error(err);
        alert('Error parsing JSON file');
      }
    };
    reader.readAsText(file);

    // Reset input so same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Reset all data
  const handleReset = () => {
    if (confirm('Reset all data to defaults? This cannot be undone.')) {
      resetData();
      resetStyleConfig();
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-100">
      {/* Header Toolbar */}
      <header className="h-16 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-between px-6 shadow-lg z-20 print:hidden">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md">
            <LayoutTemplate size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">
              CopecGen
            </h1>
            <p className="text-[10px] text-slate-400 -mt-0.5">Datasheet Designer</p>
          </div>
        </div>

        {/* Center - Zoom Controls */}
        <div className="flex items-center gap-2 bg-slate-800/50 rounded-lg px-2 py-1">
          <button
            onClick={handleZoomOut}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"
            title="Zoom out"
          >
            <ZoomOut size={14} />
          </button>
          <span className="text-xs font-mono text-slate-300 w-12 text-center">{zoom}%</span>
          <button
            onClick={handleZoomIn}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"
            title="Zoom in"
          >
            <ZoomIn size={14} />
          </button>
          <button
            onClick={handleZoomReset}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"
            title="Reset zoom"
          >
            <Maximize2 size={14} />
          </button>
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-2">
          {/* Reset */}
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-2 text-xs text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
            title="Reset to defaults"
          >
            <RotateCcw size={14} />
          </button>

          <div className="w-px h-6 bg-slate-700" />

          {/* Import */}
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept=".json"
            onChange={handleImportJson}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-3 py-2 text-xs bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
            title="Import JSON"
          >
            <Upload size={14} />
            Import
          </button>

          {/* Export JSON */}
          <button
            onClick={handleExportJson}
            className="flex items-center gap-2 px-3 py-2 text-xs bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
            title="Export as JSON"
          >
            <Download size={14} />
            JSON
          </button>

          <div className="w-px h-6 bg-slate-700" />

          {/* Browser Print */}
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-3 py-2 text-xs bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
            title="Print using browser"
          >
            <Printer size={14} />
            Print
          </button>

          {/* Export PDF */}
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-lg shadow-lg transition-all active:scale-95"
          >
            <FileDown size={16} />
            Export PDF
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Sidebar (Data Editor) */}
        <div className="w-96 flex-shrink-0 z-10 shadow-xl print:hidden">
          <EditorPanel
            data={data}
            styleConfig={styleConfig}
            onUpdateData={setData}
            onUpdateStyle={setStyleConfig}
          />
        </div>

        {/* Preview Area */}
        <main
          className="flex-1 bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 overflow-y-auto relative flex justify-center p-8 custom-scroll print:p-0 print:overflow-visible print:bg-white print:block"
          style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.03) 0%, transparent 50%)',
          }}
        >
          {/* Zoom container */}
          <div
            className="print:w-full transition-transform duration-200 origin-top"
            style={{ transform: `scale(${zoom / 100})` }}
          >
            <DocumentPreview
              ref={previewRef}
              data={data}
              styleConfig={styleConfig}
              onUpdateData={setData}
            />
          </div>

          {/* Preview badge */}
          <div className="fixed bottom-6 flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full shadow-lg text-xs text-slate-500 print:hidden z-20">
            <Eye size={12} />
            <span>Live Preview</span>
          </div>
        </main>

        {/* Right Sidebar (Design Editor) */}
        <div className="w-80 flex-shrink-0 z-10 shadow-xl print:hidden border-l border-gray-200">
          <PageDesignEditor
            data={data}
            onUpdateData={setData}
            styleConfig={styleConfig}
            onUpdateStyle={setStyleConfig}
          />
        </div>
      </div>

      {/* Export Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onExport={handleExportPdf}
        productTitle={data.title}
      />
    </div>
  );
};

export default App;
