/**
 * Design Controls Section
 * Controls for colors, fonts, and visual styling
 */
import React from 'react';
import { StyleConfig } from '../../types';
import { PRESET_STYLES } from '../../lib/designTokens';
import { Palette, Type, Sparkles, RotateCcw } from 'lucide-react';

interface DesignControlsProps {
    styleConfig: StyleConfig;
    onUpdateStyle: (updates: Partial<StyleConfig>) => void;
    onReset?: () => void;
}

export const DesignControls: React.FC<DesignControlsProps> = ({
    styleConfig,
    onUpdateStyle,
    onReset,
}) => {
    const applyPreset = (presetName: keyof typeof PRESET_STYLES) => {
        const preset = PRESET_STYLES[presetName];
        onUpdateStyle(preset);
    };

    return (
        <section className="space-y-5">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Palette size={16} className="text-blue-500" />
                    <h3 className="text-sm uppercase tracking-wider text-gray-500 font-bold">
                        Design & Branding
                    </h3>
                </div>
                {onReset && (
                    <button
                        onClick={onReset}
                        className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 transition-colors"
                        title="Reset to defaults"
                    >
                        <RotateCcw size={12} />
                        Reset
                    </button>
                )}
            </div>

            {/* Color Controls */}
            <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-600">Primary</label>
                    <div className="relative">
                        <input
                            type="color"
                            value={styleConfig.primaryColor}
                            onChange={(e) => onUpdateStyle({ primaryColor: e.target.value })}
                            className="w-full h-10 p-0.5 border border-gray-200 rounded-lg cursor-pointer bg-white shadow-sm hover:shadow-md transition-shadow"
                        />
                    </div>
                    <span className="block text-[10px] text-gray-400 text-center font-mono">
                        {styleConfig.primaryColor.toUpperCase()}
                    </span>
                </div>

                <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-600">Secondary</label>
                    <div className="relative">
                        <input
                            type="color"
                            value={styleConfig.secondaryColor}
                            onChange={(e) => onUpdateStyle({ secondaryColor: e.target.value })}
                            className="w-full h-10 p-0.5 border border-gray-200 rounded-lg cursor-pointer bg-white shadow-sm hover:shadow-md transition-shadow"
                        />
                    </div>
                    <span className="block text-[10px] text-gray-400 text-center font-mono">
                        {styleConfig.secondaryColor.toUpperCase()}
                    </span>
                </div>

                <div className="space-y-1">
                    <label className="block text-xs font-medium text-gray-600">Accent</label>
                    <div className="relative">
                        <input
                            type="color"
                            value={styleConfig.accentColor}
                            onChange={(e) => onUpdateStyle({ accentColor: e.target.value })}
                            className="w-full h-10 p-0.5 border border-gray-200 rounded-lg cursor-pointer bg-white shadow-sm hover:shadow-md transition-shadow"
                        />
                    </div>
                    <span className="block text-[10px] text-gray-400 text-center font-mono">
                        {styleConfig.accentColor.toUpperCase()}
                    </span>
                </div>
            </div>

            {/* Presets */}
            <div className="space-y-2">
                <label className="flex items-center gap-1 text-xs font-medium text-gray-600">
                    <Sparkles size={12} className="text-amber-500" />
                    Quick Presets
                </label>
                <div className="flex gap-2">
                    <button
                        onClick={() => applyPreset('copecClassic')}
                        className="flex-1 px-3 py-2 text-xs font-medium rounded-lg border border-gray-200 bg-gradient-to-br from-red-50 to-blue-50 hover:from-red-100 hover:to-blue-100 transition-colors"
                    >
                        COPEC Classic
                    </button>
                    <button
                        onClick={() => applyPreset('minimal')}
                        className="flex-1 px-3 py-2 text-xs font-medium rounded-lg border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 transition-colors"
                    >
                        Minimal
                    </button>
                    <button
                        onClick={() => applyPreset('industrial')}
                        className="flex-1 px-3 py-2 text-xs font-medium rounded-lg border border-gray-200 bg-gradient-to-br from-orange-50 to-yellow-50 hover:from-orange-100 hover:to-yellow-100 transition-colors"
                    >
                        Industrial
                    </button>
                </div>
            </div>

            {/* Typography Controls */}
            <div className="space-y-3">
                <div className="flex items-center gap-1">
                    <Type size={12} className="text-gray-500" />
                    <label className="text-xs font-medium text-gray-600">Typography</label>
                </div>

                <div className="space-y-3">
                    <div>
                        <label className="block text-[10px] text-gray-400 mb-1">Base Font Size</label>
                        <div className="flex items-center gap-3">
                            <input
                                type="range"
                                min="12"
                                max="18"
                                step="0.5"
                                value={styleConfig.baseFontSize}
                                onChange={(e) => onUpdateStyle({ baseFontSize: Number(e.target.value) })}
                                className="flex-1 h-2 appearance-none rounded-full bg-gray-200 cursor-pointer"
                            />
                            <span className="text-xs font-mono text-gray-500 w-10 text-right">
                                {styleConfig.baseFontSize}px
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <div>
                            <label className="block text-[10px] text-gray-400 mb-1">Headings Font</label>
                            <select
                                value={styleConfig.fontFamilyHeadings}
                                onChange={(e) => onUpdateStyle({ fontFamilyHeadings: e.target.value })}
                                className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg bg-white"
                            >
                                <option value="'Nunito', sans-serif">Nunito</option>
                                <option value="'Barlow', sans-serif">Barlow</option>
                                <option value="'Inter', sans-serif">Inter</option>
                                <option value="'Roboto', sans-serif">Roboto</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[10px] text-gray-400 mb-1">Body Font</label>
                            <select
                                value={styleConfig.fontFamilyBody}
                                onChange={(e) => onUpdateStyle({ fontFamilyBody: e.target.value })}
                                className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg bg-white"
                            >
                                <option value="'Barlow', sans-serif">Barlow</option>
                                <option value="'Nunito', sans-serif">Nunito</option>
                                <option value="'Inter', sans-serif">Inter</option>
                                <option value="'Roboto', sans-serif">Roboto</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
