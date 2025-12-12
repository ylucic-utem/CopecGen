/**
 * Specifications Preview Component
 * Renders technical specifications in a professional datasheet style
 * Supports: paragraphs, lists, stats cards, subheadings, and key-value pairs
 */
import React from 'react';
import { SpecSection, SpecContentBlock, StyleConfig } from '../../types';

interface SpecificationsPreviewProps {
    specs: SpecSection[];
    styleConfig: StyleConfig;
}


export const SpecificationsPreview: React.FC<SpecificationsPreviewProps> = ({
    specs,
    styleConfig,
}) => {
    const {
        primaryColor,
        secondaryColor,
        accentColor,
        fontFamilyHeadings,
        fontFamilyBody,
    } = styleConfig;

    // Render individual content block
    const renderContentBlock = (block: SpecContentBlock) => {
        switch (block.type) {
            case 'paragraph':
                return (
                    <p
                        key={block.id}
                        className="text-gray-600 text-sm leading-relaxed mb-3"
                        style={{ fontFamily: fontFamilyBody }}
                    >
                        {block.content}
                    </p>
                );

            case 'subheading':
                return (
                    <div key={block.id} className="flex items-center gap-2 mb-3 mt-4">
                        <div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: accentColor }}
                        />
                        <h4
                            className="text-sm font-bold text-gray-700"
                            style={{ fontFamily: fontFamilyHeadings }}
                        >
                            {block.content}
                        </h4>
                    </div>
                );

            case 'list':
                return (
                    <ul key={block.id} className="mb-4 ml-1 space-y-1.5">
                        {(block.items || []).map((item, index) => (
                            <li
                                key={index}
                                className="flex items-start gap-2 text-sm text-gray-600"
                                style={{ fontFamily: fontFamilyBody }}
                            >
                                <span
                                    className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                                    style={{ backgroundColor: accentColor }}
                                />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                );

            case 'stats':
                return (
                    <div key={block.id} className="grid grid-cols-4 gap-3 mb-4">
                        {(block.stats || []).map((stat) => (
                            <div
                                key={stat.id}
                                className="relative overflow-hidden rounded-lg border-2 p-3 text-center transition-all"
                                style={{
                                    borderColor: stat.highlight ? accentColor : '#e5e7eb',
                                    backgroundColor: stat.highlight ? `${accentColor}10` : '#fafafa',
                                }}
                            >
                                {/* Top accent bar */}
                                <div
                                    className="absolute top-0 left-0 right-0 h-1"
                                    style={{ backgroundColor: accentColor, opacity: stat.highlight ? 1 : 0.5 }}
                                />
                                <div
                                    className="text-lg font-bold"
                                    style={{ color: secondaryColor, fontFamily: fontFamilyHeadings }}
                                >
                                    {stat.value}
                                </div>
                                <div
                                    className="text-[10px] font-medium uppercase tracking-wide text-gray-600 mt-0.5"
                                >
                                    {stat.label}
                                </div>
                                {stat.sublabel && (
                                    <div className="text-[9px] text-gray-400 mt-0.5">
                                        {stat.sublabel}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                );

            case 'keyvalue':
                return (
                    <div key={block.id} className="grid grid-cols-2 gap-x-8 gap-y-2 mb-4">
                        {(block.keyValues || []).map((kv, index) => (
                            <div
                                key={index}
                                className="flex items-baseline border-b border-gray-100 pb-1.5"
                            >
                                <span
                                    className="text-xs font-bold uppercase tracking-wide mr-2"
                                    style={{ color: secondaryColor }}
                                >
                                    {kv.label}:
                                </span>
                                <span
                                    className="text-sm text-gray-600"
                                    style={{ fontFamily: fontFamilyBody }}
                                >
                                    {kv.value}
                                </span>
                            </div>
                        ))}
                    </div>
                );

            default:
                return null;
        }
    };

    // Render legacy items (backward compatibility)
    const renderLegacyItems = (items: SpecSection['items']) => {
        if (!items || items.length === 0) return null;

        return (
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                {items.map((item) => (
                    <div key={item.id} className="border-b border-gray-100 pb-2">
                        <span
                            className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1"
                            style={{ color: secondaryColor }}
                        >
                            {item.label}
                        </span>
                        <span
                            className="block text-gray-700 text-sm"
                            style={{ fontFamily: fontFamilyBody }}
                        >
                            {item.value}
                        </span>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {specs.map((section) => {
                const hasBlocks = section.blocks && section.blocks.length > 0;
                const hasLegacyItems = section.items && section.items.length > 0;

                return (
                    <div
                        key={section.id}
                        className="relative bg-gradient-to-br from-white to-gray-50/50 rounded-xl border border-gray-100 shadow-sm overflow-hidden break-inside-avoid"
                    >
                        {/* Left accent border */}
                        <div
                            className="absolute left-0 top-0 bottom-0 w-1"
                            style={{ backgroundColor: accentColor }}
                        />

                        {/* Section Header */}
                        <div className="px-5 py-4 border-b border-gray-100 bg-white/80">
                            <div className="flex items-center gap-3">
                                {/* Brand Red Circle */}
                                <div
                                    className="w-4 h-4 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: primaryColor }}
                                />
                                <h3
                                    className="text-base font-bold"
                                    style={{ color: secondaryColor, fontFamily: fontFamilyHeadings }}
                                >
                                    {section.title}
                                </h3>
                            </div>
                        </div>

                        {/* Section Content */}
                        <div className="px-5 py-4">
                            {/* Render rich content blocks if available */}
                            {hasBlocks && (
                                <div>
                                    {section.blocks!.map(block => renderContentBlock(block))}
                                </div>
                            )}

                            {/* Render legacy items for backward compatibility */}
                            {!hasBlocks && hasLegacyItems && renderLegacyItems(section.items)}

                            {/* Empty state */}
                            {!hasBlocks && !hasLegacyItems && (
                                <p className="text-sm text-gray-400 italic">
                                    Sin especificaciones definidas.
                                </p>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
