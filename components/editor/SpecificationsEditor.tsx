/**
 * Specifications Editor
 * Multi-section specifications with key-value pairs
 */
import React from 'react';
import { SpecSection, StyleConfig } from '../../types';
import { Plus, Trash2, ChevronDown, ChevronRight, Settings2 } from 'lucide-react';

interface SpecificationsEditorProps {
    specs: SpecSection[];
    styleConfig: StyleConfig;
    onAddSection: () => void;
    onUpdateSectionTitle: (id: string, title: string) => void;
    onRemoveSection: (id: string) => void;
    onAddItem: (sectionId: string) => void;
    onUpdateItem: (sectionId: string, itemId: string, field: 'label' | 'value', value: string) => void;
    onRemoveItem: (sectionId: string, itemId: string) => void;
}

export const SpecificationsEditor: React.FC<SpecificationsEditorProps> = ({
    specs,
    styleConfig,
    onAddSection,
    onUpdateSectionTitle,
    onRemoveSection,
    onAddItem,
    onUpdateItem,
    onRemoveItem,
}) => {
    const [expandedSections, setExpandedSections] = React.useState<Set<string>>(
        new Set(specs.map(s => s.id))
    );

    const toggleSection = (id: string) => {
        const newExpanded = new Set(expandedSections);
        if (newExpanded.has(id)) {
            newExpanded.delete(id);
        } else {
            newExpanded.add(id);
        }
        setExpandedSections(newExpanded);
    };

    return (
        <section className="space-y-4">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Settings2 size={16} className="text-blue-500" />
                    <h3 className="text-sm uppercase tracking-wider text-gray-500 font-bold">
                        Technical Specifications
                    </h3>
                </div>
                <button
                    onClick={onAddSection}
                    className="flex items-center gap-1 px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 transition-colors"
                >
                    <Plus size={14} />
                    Add Section
                </button>
            </div>

            <div className="space-y-3">
                {specs.length === 0 ? (
                    <div className="text-center py-6 text-xs text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                        No specification sections yet. Click "Add Section" to start.
                    </div>
                ) : (
                    specs.map((section) => {
                        const isExpanded = expandedSections.has(section.id);

                        return (
                            <div
                                key={section.id}
                                className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden"
                            >
                                {/* Section Header */}
                                <div className="flex items-center gap-2 p-3 bg-white border-b border-gray-100">
                                    <button
                                        onClick={() => toggleSection(section.id)}
                                        className="p-0.5 text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                    </button>

                                    {/* Section accent bar */}
                                    <div
                                        className="w-1 h-5 rounded-full"
                                        style={{ backgroundColor: styleConfig.accentColor }}
                                    />

                                    <input
                                        type="text"
                                        value={section.title}
                                        onChange={(e) => onUpdateSectionTitle(section.id, e.target.value)}
                                        className="flex-1 font-semibold text-sm bg-transparent border-none focus:outline-none
                             focus:ring-0 placeholder:text-gray-300"
                                        placeholder="Section Title"
                                    />

                                    <span className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                                        {section.items.length} items
                                    </span>

                                    <button
                                        onClick={() => onRemoveSection(section.id)}
                                        className="p-1 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                                        title="Remove section"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>

                                {/* Section Content */}
                                {isExpanded && (
                                    <div className="p-3 space-y-2">
                                        {section.items.map((item) => (
                                            <div
                                                key={item.id}
                                                className="grid grid-cols-[1fr,1.5fr,auto] gap-2 items-start"
                                            >
                                                <input
                                                    type="text"
                                                    value={item.label}
                                                    onChange={(e) => onUpdateItem(section.id, item.id, 'label', e.target.value)}
                                                    placeholder="Label"
                                                    className="px-2 py-1.5 text-xs font-medium bg-white border border-gray-200 rounded-md
                                   focus:border-blue-400 focus:ring-1 focus:ring-blue-100 focus:outline-none"
                                                />
                                                <textarea
                                                    value={item.value}
                                                    onChange={(e) => onUpdateItem(section.id, item.id, 'value', e.target.value)}
                                                    placeholder="Value or description"
                                                    rows={1}
                                                    className="px-2 py-1.5 text-xs bg-white border border-gray-200 rounded-md resize-none
                                   focus:border-blue-400 focus:ring-1 focus:ring-blue-100 focus:outline-none"
                                                />
                                                <button
                                                    onClick={() => onRemoveItem(section.id, item.id)}
                                                    className="p-1 mt-0.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                                                >
                                                    <Trash2 size={12} />
                                                </button>
                                            </div>
                                        ))}

                                        <button
                                            onClick={() => onAddItem(section.id)}
                                            className="w-full py-2 text-xs text-gray-500 border border-dashed border-gray-300 rounded-md
                               hover:bg-white hover:text-gray-700 hover:border-gray-400 transition-colors"
                                        >
                                            + Add Specification Item
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </section>
    );
};
