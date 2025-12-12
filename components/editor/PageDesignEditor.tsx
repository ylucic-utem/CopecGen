/**
 * PageDesignEditor
 * Right sidebar editor for fine-tuning page design
 */
import React, { useRef } from 'react';
import { StyleConfig, DatasheetData } from '../../types';
import { LayoutTemplate, Image as ImageIcon, PaintBucket, Upload, X, Type } from 'lucide-react';

interface PageDesignEditorProps {
    data: DatasheetData;
    onUpdateData: (newData: DatasheetData) => void;
    styleConfig: StyleConfig;
    onUpdateStyle: (updates: Partial<StyleConfig>) => void;
}

export const PageDesignEditor: React.FC<PageDesignEditorProps> = ({
    data,
    onUpdateData,
    styleConfig,
    onUpdateStyle,
}) => {
    const pageDesign = styleConfig.pageDesign || {
        headerHeight: 120,
        footerHeight: 80,
        backgroundType: 'color',
        backgroundImage: null,
        backgroundGradient: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        backgroundColor: '#ffffff'
    };
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUpdatePageDesign = (updates: Partial<typeof pageDesign>) => {
        onUpdateStyle({
            ...styleConfig,
            pageDesign: {
                ...pageDesign,
                ...updates,
            },
        });
    };

    // Helper to parse simple linear gradients
    // Supported format: linear-gradient(135deg, #color1 0%, #color2 100%)
    const getGradientColors = (gradientStr: string) => {
        try {
            // Defaults
            let start = '#ffffff';
            let end = '#000000';
            let angle = '135';

            // Extract angle
            const angleMatch = gradientStr.match(/(\d+)deg/);
            if (angleMatch) angle = angleMatch[1];

            // Extract hex colors (simple regex for #RRGGBB)
            const matches = gradientStr.match(/#[a-fA-F0-9]{6}/g);
            if (matches && matches.length >= 2) {
                start = matches[0];
                end = matches[1];
            }

            return { start, end, angle };
        } catch (e) {
            return { start: '#ffffff', end: '#000000', angle: '135' };
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const result = event.target?.result as string;
            handleUpdatePageDesign({
                backgroundType: 'image',
                backgroundImage: result,
            });
        };
        reader.readAsDataURL(file);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className="h-full flex flex-col bg-white border-l border-gray-200">
            <div className="flex-shrink-0 h-12 px-4 flex items-center border-b border-gray-100 bg-gray-50">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Page Design
                </span>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6 custom-scroll">
                {/* Layout Dimensions */}
                <section className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                        <LayoutTemplate size={16} className="text-blue-500" />
                        <h3 className="text-sm font-bold text-gray-700">Dimensions</h3>
                    </div>

                    <div className="space-y-3">
                        <div>
                            <div className="flex justify-between mb-1">
                                <label className="text-xs font-medium text-gray-600">Header Height</label>
                                <span className="text-xs font-mono text-gray-400">{pageDesign.headerHeight}px</span>
                            </div>
                            <input
                                type="range"
                                min="50"
                                max="300"
                                step="5"
                                value={pageDesign.headerHeight}
                                onChange={(e) => handleUpdatePageDesign({ headerHeight: Number(e.target.value) })}
                                className="w-full h-2 rounded-lg appearance-none bg-gray-200 accent-blue-500"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between mb-1">
                                <label className="text-xs font-medium text-gray-600">Footer Height</label>
                                <span className="text-xs font-mono text-gray-400">{pageDesign.footerHeight}px</span>
                            </div>
                            <input
                                type="range"
                                min="30"
                                max="200"
                                step="5"
                                value={pageDesign.footerHeight}
                                onChange={(e) => handleUpdatePageDesign({ footerHeight: Number(e.target.value) })}
                                className="w-full h-2 rounded-lg appearance-none bg-gray-200 accent-blue-500"
                            />
                        </div>
                    </div>

                    {/* Header/Footer Text Inputs */}
                    <div className="space-y-3 pt-2 border-t border-gray-100">
                        <div className="flex items-center gap-1.5 text-gray-700">
                            <Type size={14} />
                            <span className="text-xs font-bold">Content</span>
                        </div>

                        {/* Header Controls */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-xs font-bold text-gray-700">Header Content</label>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="text-[10px] text-gray-500 mb-0.5 block">Left Text</label>
                                    <input
                                        type="text"
                                        value={data.headerText || ''}
                                        onChange={(e) => onUpdateData({ ...data, headerText: e.target.value })}
                                        className="w-full text-xs p-1.5 border border-gray-200 rounded focus:border-blue-400 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] text-gray-500 mb-0.5 block">Right Text</label>
                                    <input
                                        type="text"
                                        value={data.headerRightText || ''}
                                        onChange={(e) => onUpdateData({ ...data, headerRightText: e.target.value })}
                                        className="w-full text-xs p-1.5 border border-gray-200 rounded focus:border-blue-400 outline-none"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-2 items-center">
                                <input
                                    type="color"
                                    value={pageDesign.headerTextColor || '#9ca3af'}
                                    onChange={(e) => handleUpdatePageDesign({ headerTextColor: e.target.value })}
                                    className="w-6 h-6 p-0 border border-gray-200 rounded cursor-pointer"
                                    title="Text Color"
                                />
                                <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded px-2 py-1">
                                    <span className="text-[10px] text-gray-500">Size</span>
                                    <input
                                        type="number"
                                        min="8"
                                        max="32"
                                        value={pageDesign.headerFontSize || 12}
                                        onChange={(e) => handleUpdatePageDesign({ headerFontSize: Number(e.target.value) })}
                                        className="w-10 text-xs bg-transparent outline-none text-right"
                                    />
                                    <span className="text-[10px] text-gray-400">px</span>
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Footer Controls */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-700">Footer Content</label>
                            <input
                                type="text"
                                value={data.footerText || ''}
                                onChange={(e) => onUpdateData({ ...data, footerText: e.target.value })}
                                className="w-full text-xs p-1.5 border border-gray-200 rounded focus:border-blue-400 outline-none"
                                placeholder="Company Info..."
                            />

                            <div className="flex gap-2 items-center">
                                <input
                                    type="color"
                                    value={pageDesign.footerTextColor || '#9ca3af'}
                                    onChange={(e) => handleUpdatePageDesign({ footerTextColor: e.target.value })}
                                    className="w-6 h-6 p-0 border border-gray-200 rounded cursor-pointer"
                                    title="Text Color"
                                />
                                <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded px-2 py-1">
                                    <span className="text-[10px] text-gray-500">Size</span>
                                    <input
                                        type="number"
                                        min="8"
                                        max="32"
                                        value={pageDesign.footerFontSize || 12}
                                        onChange={(e) => handleUpdatePageDesign({ footerFontSize: Number(e.target.value) })}
                                        className="w-10 text-xs bg-transparent outline-none text-right"
                                    />
                                    <span className="text-[10px] text-gray-400">px</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <hr className="border-gray-100" />

                {/* Background Settings */}
                <section className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                        <ImageIcon size={16} className="text-purple-500" />
                        <h3 className="text-sm font-bold text-gray-700">Background</h3>
                    </div>

                    {/* Background Type Tabs */}
                    <div className="flex bg-gray-100 p-1 rounded-lg">
                        {(['color', 'gradient', 'image'] as const).map((type) => (
                            <button
                                key={type}
                                onClick={() => handleUpdatePageDesign({ backgroundType: type })}
                                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${pageDesign.backgroundType === type
                                    ? 'bg-white text-gray-800 shadow-sm'
                                    : 'text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                {type.charAt(0).toUpperCase() + type.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Controls based on type */}
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">

                        {pageDesign.backgroundType === 'color' && (
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-gray-600 flex items-center gap-2">
                                    <PaintBucket size={14} />
                                    Solid Color
                                </label>
                                <div className="flex gap-2">
                                    <input
                                        type="color"
                                        value={pageDesign.backgroundColor}
                                        onChange={(e) => handleUpdatePageDesign({ backgroundColor: e.target.value })}
                                        className="w-10 h-10 p-1 rounded border border-gray-200"
                                    />
                                    <input
                                        type="text"
                                        value={pageDesign.backgroundColor}
                                        onChange={(e) => handleUpdatePageDesign({ backgroundColor: e.target.value })}
                                        className="flex-1 text-xs border border-gray-200 rounded px-2 font-mono uppercase"
                                    />
                                </div>
                            </div>
                        )}

                        {pageDesign.backgroundType === 'gradient' && (
                            <div className="space-y-4">
                                {/* Gradient Controls */}
                                <div>
                                    <label className="text-xs font-medium text-gray-600 mb-2 block">Gradient Colors</label>
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="flex-1 space-y-1">
                                            <span className="text-[10px] text-gray-400">Start</span>
                                            <div className="flex gap-1">
                                                <input
                                                    type="color"
                                                    value={getGradientColors(pageDesign.backgroundGradient).start}
                                                    onChange={(e) => {
                                                        const current = getGradientColors(pageDesign.backgroundGradient);
                                                        handleUpdatePageDesign({
                                                            backgroundGradient: `linear-gradient(${current.angle}deg, ${e.target.value} 0%, ${current.end} 100%)`
                                                        });
                                                    }}
                                                    className="w-full h-8 p-0.5 rounded border border-gray-200"
                                                />
                                            </div>
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <span className="text-[10px] text-gray-400">End</span>
                                            <div className="flex gap-1">
                                                <input
                                                    type="color"
                                                    value={getGradientColors(pageDesign.backgroundGradient).end}
                                                    onChange={(e) => {
                                                        const current = getGradientColors(pageDesign.backgroundGradient);
                                                        handleUpdatePageDesign({
                                                            backgroundGradient: `linear-gradient(${current.angle}deg, ${current.start} 0%, ${e.target.value} 100%)`
                                                        });
                                                    }}
                                                    className="w-full h-8 p-0.5 rounded border border-gray-200"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <div className="flex justify-between">
                                            <span className="text-[10px] text-gray-400">Angle</span>
                                            <span className="text-[10px] text-gray-400">{getGradientColors(pageDesign.backgroundGradient).angle}°</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="0"
                                            max="360"
                                            value={getGradientColors(pageDesign.backgroundGradient).angle}
                                            onChange={(e) => {
                                                const current = getGradientColors(pageDesign.backgroundGradient);
                                                handleUpdatePageDesign({
                                                    backgroundGradient: `linear-gradient(${e.target.value}deg, ${current.start} 0%, ${current.end} 100%)`
                                                });
                                            }}
                                            className="w-full h-2 rounded-lg appearance-none bg-gray-200 accent-purple-500"
                                        />
                                    </div>
                                </div>

                                {/* Raw CSS (Optional/ReadOnly) */}
                                <div className="pt-2 border-t border-gray-100">
                                    <label className="text-[10px] text-gray-400 mb-1 block">CSS Output</label>
                                    <code className="block text-[10px] text-gray-500 bg-gray-100 p-1 rounded break-all">
                                        {pageDesign.backgroundGradient}
                                    </code>
                                </div>

                                <div className="grid grid-cols-2 gap-2 pt-2">
                                    <button
                                        onClick={() => handleUpdatePageDesign({ backgroundGradient: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' })}
                                        className="h-6 rounded border border-gray-200 bg-gray-100 hover:bg-white text-[10px] text-gray-500"
                                    >
                                        Reset Gray
                                    </button>
                                    <button
                                        onClick={() => handleUpdatePageDesign({ backgroundGradient: 'linear-gradient(to top, #accbee 0%, #e7f0fd 100%)' })}
                                        className="h-6 rounded border border-gray-200 bg-gray-100 hover:bg-white text-[10px] text-gray-500"
                                    >
                                        Reset Blue
                                    </button>
                                </div>
                            </div>
                        )}

                        {pageDesign.backgroundType === 'image' && (
                            <div className="space-y-3">
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleImageUpload}
                                    className="hidden"
                                    accept="image/*"
                                />

                                {pageDesign.backgroundImage ? (
                                    <div className="relative group">
                                        <img
                                            src={pageDesign.backgroundImage}
                                            className="w-full h-32 object-cover rounded border border-gray-200"
                                            alt="Background"
                                        />
                                        <button
                                            onClick={() => handleUpdatePageDesign({ backgroundImage: null })}
                                            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <X size={12} />
                                        </button>
                                    </div>
                                ) : (
                                    <div
                                        onClick={() => fileInputRef.current?.click()}
                                        className="h-32 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center text-gray-400 hover:border-blue-400 hover:text-blue-500 cursor-pointer transition-colors"
                                    >
                                        <Upload size={20} className="mb-2" />
                                        <span className="text-xs">Upload Image</span>
                                    </div>
                                )}

                                <div className="flex justify-end">
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        className="text-xs text-blue-500 hover:underline"
                                    >
                                        {pageDesign.backgroundImage ? 'Change Image' : ''}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
};
