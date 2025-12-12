/**
 * Specifications Editor V2
 * Rich content editor for technical specifications
 * Supports: paragraphs, lists, stats cards, subheadings, and key-value pairs
 */
import React, { useState } from 'react';
import { SpecSection, SpecContentBlock, SpecStat, StyleConfig } from '../../types';
import {
    Plus,
    Trash2,
    ChevronDown,
    ChevronRight,
    Settings2,
    Type,
    List,
    BarChart3,
    Hash,
    GripVertical,
    FileText
} from 'lucide-react';

interface SpecificationsEditorV2Props {
    specs: SpecSection[];
    styleConfig: StyleConfig;
    onUpdateSpecs: (specs: SpecSection[]) => void;
}

// Generate unique ID
const generateId = () => `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Block type options
const BLOCK_TYPES = [
    { type: 'paragraph', label: 'Párrafo', icon: Type, description: 'Texto descriptivo' },
    { type: 'list', label: 'Lista', icon: List, description: 'Viñetas' },
    { type: 'stats', label: 'Métricas', icon: BarChart3, description: 'Tarjetas visuales' },
    { type: 'subheading', label: 'Subtítulo', icon: Hash, description: 'Encabezado secundario' },
    { type: 'keyvalue', label: 'Clave-Valor', icon: FileText, description: 'Etiqueta: Valor' },
] as const;

export const SpecificationsEditorV2: React.FC<SpecificationsEditorV2Props> = ({
    specs,
    styleConfig,
    onUpdateSpecs,
}) => {
    const [expandedSections, setExpandedSections] = useState<Set<string>>(
        new Set(specs.map(s => s.id))
    );
    const [showBlockTypeMenu, setShowBlockTypeMenu] = useState<string | null>(null);

    const toggleSection = (id: string) => {
        const newExpanded = new Set(expandedSections);
        if (newExpanded.has(id)) {
            newExpanded.delete(id);
        } else {
            newExpanded.add(id);
        }
        setExpandedSections(newExpanded);
    };

    // Section operations
    const addSection = () => {
        const newSection: SpecSection = {
            id: generateId(),
            title: 'Nueva Sección',
            items: [],
            blocks: []
        };
        onUpdateSpecs([...specs, newSection]);
    };

    const updateSectionTitle = (sectionId: string, title: string) => {
        onUpdateSpecs(specs.map(s =>
            s.id === sectionId ? { ...s, title } : s
        ));
    };

    const removeSection = (sectionId: string) => {
        onUpdateSpecs(specs.filter(s => s.id !== sectionId));
    };

    // Block operations
    const addBlock = (sectionId: string, type: SpecContentBlock['type']) => {
        const newBlock: SpecContentBlock = {
            id: generateId(),
            type,
            content: type === 'paragraph' || type === 'subheading' ? '' : undefined,
            items: type === 'list' ? [''] : undefined,
            stats: type === 'stats' ? [{ id: generateId(), value: '', label: '' }] : undefined,
            keyValues: type === 'keyvalue' ? [{ label: '', value: '' }] : undefined,
        };

        onUpdateSpecs(specs.map(s =>
            s.id === sectionId
                ? { ...s, blocks: [...(s.blocks || []), newBlock] }
                : s
        ));
        setShowBlockTypeMenu(null);
    };

    const updateBlock = (sectionId: string, blockId: string, updates: Partial<SpecContentBlock>) => {
        onUpdateSpecs(specs.map(s =>
            s.id === sectionId
                ? {
                    ...s,
                    blocks: (s.blocks || []).map(b =>
                        b.id === blockId ? { ...b, ...updates } : b
                    )
                }
                : s
        ));
    };

    const removeBlock = (sectionId: string, blockId: string) => {
        onUpdateSpecs(specs.map(s =>
            s.id === sectionId
                ? { ...s, blocks: (s.blocks || []).filter(b => b.id !== blockId) }
                : s
        ));
    };

    // Stats operations within a block
    const addStat = (sectionId: string, blockId: string) => {
        onUpdateSpecs(specs.map(s =>
            s.id === sectionId
                ? {
                    ...s,
                    blocks: (s.blocks || []).map(b =>
                        b.id === blockId && b.type === 'stats'
                            ? { ...b, stats: [...(b.stats || []), { id: generateId(), value: '', label: '' }] }
                            : b
                    )
                }
                : s
        ));
    };

    const updateStat = (sectionId: string, blockId: string, statId: string, updates: Partial<SpecStat>) => {
        onUpdateSpecs(specs.map(s =>
            s.id === sectionId
                ? {
                    ...s,
                    blocks: (s.blocks || []).map(b =>
                        b.id === blockId && b.type === 'stats'
                            ? {
                                ...b,
                                stats: (b.stats || []).map(stat =>
                                    stat.id === statId ? { ...stat, ...updates } : stat
                                )
                            }
                            : b
                    )
                }
                : s
        ));
    };

    const removeStat = (sectionId: string, blockId: string, statId: string) => {
        onUpdateSpecs(specs.map(s =>
            s.id === sectionId
                ? {
                    ...s,
                    blocks: (s.blocks || []).map(b =>
                        b.id === blockId && b.type === 'stats'
                            ? { ...b, stats: (b.stats || []).filter(stat => stat.id !== statId) }
                            : b
                    )
                }
                : s
        ));
    };

    // List item operations
    const addListItem = (sectionId: string, blockId: string) => {
        onUpdateSpecs(specs.map(s =>
            s.id === sectionId
                ? {
                    ...s,
                    blocks: (s.blocks || []).map(b =>
                        b.id === blockId && b.type === 'list'
                            ? { ...b, items: [...(b.items || []), ''] }
                            : b
                    )
                }
                : s
        ));
    };

    const updateListItem = (sectionId: string, blockId: string, index: number, value: string) => {
        onUpdateSpecs(specs.map(s =>
            s.id === sectionId
                ? {
                    ...s,
                    blocks: (s.blocks || []).map(b =>
                        b.id === blockId && b.type === 'list'
                            ? {
                                ...b,
                                items: (b.items || []).map((item, i) =>
                                    i === index ? value : item
                                )
                            }
                            : b
                    )
                }
                : s
        ));
    };

    const removeListItem = (sectionId: string, blockId: string, index: number) => {
        onUpdateSpecs(specs.map(s =>
            s.id === sectionId
                ? {
                    ...s,
                    blocks: (s.blocks || []).map(b =>
                        b.id === blockId && b.type === 'list'
                            ? { ...b, items: (b.items || []).filter((_, i) => i !== index) }
                            : b
                    )
                }
                : s
        ));
    };

    // Key-Value operations
    const addKeyValue = (sectionId: string, blockId: string) => {
        onUpdateSpecs(specs.map(s =>
            s.id === sectionId
                ? {
                    ...s,
                    blocks: (s.blocks || []).map(b =>
                        b.id === blockId && b.type === 'keyvalue'
                            ? { ...b, keyValues: [...(b.keyValues || []), { label: '', value: '' }] }
                            : b
                    )
                }
                : s
        ));
    };

    const updateKeyValue = (sectionId: string, blockId: string, index: number, field: 'label' | 'value', value: string) => {
        onUpdateSpecs(specs.map(s =>
            s.id === sectionId
                ? {
                    ...s,
                    blocks: (s.blocks || []).map(b =>
                        b.id === blockId && b.type === 'keyvalue'
                            ? {
                                ...b,
                                keyValues: (b.keyValues || []).map((kv, i) =>
                                    i === index ? { ...kv, [field]: value } : kv
                                )
                            }
                            : b
                    )
                }
                : s
        ));
    };

    const removeKeyValue = (sectionId: string, blockId: string, index: number) => {
        onUpdateSpecs(specs.map(s =>
            s.id === sectionId
                ? {
                    ...s,
                    blocks: (s.blocks || []).map(b =>
                        b.id === blockId && b.type === 'keyvalue'
                            ? { ...b, keyValues: (b.keyValues || []).filter((_, i) => i !== index) }
                            : b
                    )
                }
                : s
        ));
    };

    // Render block editor based on type
    const renderBlockEditor = (section: SpecSection, block: SpecContentBlock) => {
        const blockTypeInfo = BLOCK_TYPES.find(bt => bt.type === block.type);
        const Icon = blockTypeInfo?.icon || Type;

        return (
            <div
                key={block.id}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-2"
            >
                {/* Block Header */}
                <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border-b border-gray-100">
                    <GripVertical size={12} className="text-gray-300 cursor-grab" />
                    <Icon size={14} className="text-blue-500" />
                    <span className="text-xs font-medium text-gray-600">{blockTypeInfo?.label}</span>
                    <div className="flex-1" />
                    <button
                        onClick={() => removeBlock(section.id, block.id)}
                        className="p-1 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                    >
                        <Trash2 size={12} />
                    </button>
                </div>

                {/* Block Content Editor */}
                <div className="p-3">
                    {/* Paragraph */}
                    {block.type === 'paragraph' && (
                        <textarea
                            value={block.content || ''}
                            onChange={(e) => updateBlock(section.id, block.id, { content: e.target.value })}
                            placeholder="Escribe una descripción técnica..."
                            rows={3}
                            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md resize-none
                                     focus:border-blue-400 focus:ring-1 focus:ring-blue-100 focus:outline-none"
                        />
                    )}

                    {/* Subheading */}
                    {block.type === 'subheading' && (
                        <input
                            type="text"
                            value={block.content || ''}
                            onChange={(e) => updateBlock(section.id, block.id, { content: e.target.value })}
                            placeholder="Subtítulo de la sección..."
                            className="w-full px-3 py-2 text-sm font-semibold border border-gray-200 rounded-md
                                     focus:border-blue-400 focus:ring-1 focus:ring-blue-100 focus:outline-none"
                        />
                    )}

                    {/* List */}
                    {block.type === 'list' && (
                        <div className="space-y-2">
                            {(block.items || []).map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <span className="text-blue-500 text-xs">•</span>
                                    <input
                                        type="text"
                                        value={item}
                                        onChange={(e) => updateListItem(section.id, block.id, index, e.target.value)}
                                        placeholder="Elemento de lista..."
                                        className="flex-1 px-2 py-1.5 text-sm border border-gray-200 rounded-md
                                                 focus:border-blue-400 focus:ring-1 focus:ring-blue-100 focus:outline-none"
                                    />
                                    <button
                                        onClick={() => removeListItem(section.id, block.id, index)}
                                        className="p-1 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded"
                                    >
                                        <Trash2 size={12} />
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={() => addListItem(section.id, block.id)}
                                className="text-xs text-blue-500 hover:text-blue-700 flex items-center gap-1"
                            >
                                <Plus size={12} /> Agregar elemento
                            </button>
                        </div>
                    )}

                    {/* Stats Cards */}
                    {block.type === 'stats' && (
                        <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-2">
                                {(block.stats || []).map((stat) => (
                                    <div
                                        key={stat.id}
                                        className="p-2 border border-dashed border-gray-300 rounded-lg bg-gray-50 relative group"
                                    >
                                        <button
                                            onClick={() => removeStat(section.id, block.id, stat.id)}
                                            className="absolute -top-2 -right-2 p-1 bg-white rounded-full shadow text-gray-300 
                                                     hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 size={10} />
                                        </button>
                                        <input
                                            type="text"
                                            value={stat.value}
                                            onChange={(e) => updateStat(section.id, block.id, stat.id, { value: e.target.value })}
                                            placeholder="10 m³"
                                            className="w-full px-2 py-1 text-sm font-bold text-center border-0 bg-transparent
                                                     focus:outline-none focus:ring-0 placeholder:text-gray-300"
                                        />
                                        <input
                                            type="text"
                                            value={stat.label}
                                            onChange={(e) => updateStat(section.id, block.id, stat.id, { label: e.target.value })}
                                            placeholder="Etiqueta"
                                            className="w-full px-2 py-0.5 text-[10px] text-center border-0 bg-transparent
                                                     focus:outline-none focus:ring-0 placeholder:text-gray-300"
                                        />
                                        <input
                                            type="text"
                                            value={stat.sublabel || ''}
                                            onChange={(e) => updateStat(section.id, block.id, stat.id, { sublabel: e.target.value })}
                                            placeholder="×4 unidades"
                                            className="w-full px-2 py-0.5 text-[9px] text-center text-gray-400 border-0 bg-transparent
                                                     focus:outline-none focus:ring-0 placeholder:text-gray-300"
                                        />
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={() => addStat(section.id, block.id)}
                                className="text-xs text-blue-500 hover:text-blue-700 flex items-center gap-1"
                            >
                                <Plus size={12} /> Agregar métrica
                            </button>
                        </div>
                    )}

                    {/* Key-Value Pairs */}
                    {block.type === 'keyvalue' && (
                        <div className="space-y-2">
                            {(block.keyValues || []).map((kv, index) => (
                                <div key={index} className="grid grid-cols-[1fr,1.5fr,auto] gap-2">
                                    <input
                                        type="text"
                                        value={kv.label}
                                        onChange={(e) => updateKeyValue(section.id, block.id, index, 'label', e.target.value)}
                                        placeholder="Etiqueta"
                                        className="px-2 py-1.5 text-xs font-medium border border-gray-200 rounded-md
                                                 focus:border-blue-400 focus:ring-1 focus:ring-blue-100 focus:outline-none"
                                    />
                                    <input
                                        type="text"
                                        value={kv.value}
                                        onChange={(e) => updateKeyValue(section.id, block.id, index, 'value', e.target.value)}
                                        placeholder="Valor"
                                        className="px-2 py-1.5 text-xs border border-gray-200 rounded-md
                                                 focus:border-blue-400 focus:ring-1 focus:ring-blue-100 focus:outline-none"
                                    />
                                    <button
                                        onClick={() => removeKeyValue(section.id, block.id, index)}
                                        className="p-1 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded"
                                    >
                                        <Trash2 size={12} />
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={() => addKeyValue(section.id, block.id)}
                                className="text-xs text-blue-500 hover:text-blue-700 flex items-center gap-1"
                            >
                                <Plus size={12} /> Agregar par
                            </button>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    return (
        <section className="space-y-4">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Settings2 size={16} className="text-blue-500" />
                    <h3 className="text-sm uppercase tracking-wider text-gray-500 font-bold">
                        Especificaciones Técnicas
                    </h3>
                </div>
                <button
                    onClick={addSection}
                    className="flex items-center gap-1 px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 transition-colors"
                >
                    <Plus size={14} />
                    Sección
                </button>
            </div>

            <div className="space-y-3">
                {specs.length === 0 ? (
                    <div className="text-center py-6 text-xs text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                        No hay secciones. Haz clic en "Sección" para comenzar.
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

                                    <div
                                        className="w-1 h-5 rounded-full"
                                        style={{ backgroundColor: styleConfig.accentColor }}
                                    />

                                    <input
                                        type="text"
                                        value={section.title}
                                        onChange={(e) => updateSectionTitle(section.id, e.target.value)}
                                        className="flex-1 font-semibold text-sm bg-transparent border-none focus:outline-none
                                                 focus:ring-0 placeholder:text-gray-300"
                                        placeholder="Título de sección"
                                    />

                                    <span className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                                        {(section.blocks || []).length} bloques
                                    </span>

                                    <button
                                        onClick={() => removeSection(section.id)}
                                        className="p-1 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                                        title="Eliminar sección"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>

                                {/* Section Content */}
                                {isExpanded && (
                                    <div className="p-3 space-y-2">
                                        {/* Existing blocks */}
                                        {(section.blocks || []).map((block) => renderBlockEditor(section, block))}

                                        {/* Add Block Button */}
                                        <div className="relative">
                                            <button
                                                onClick={() => setShowBlockTypeMenu(
                                                    showBlockTypeMenu === section.id ? null : section.id
                                                )}
                                                className="w-full py-2 text-xs text-gray-500 border border-dashed border-gray-300 rounded-md
                                                         hover:bg-white hover:text-gray-700 hover:border-gray-400 transition-colors flex items-center justify-center gap-2"
                                            >
                                                <Plus size={14} />
                                                Agregar bloque de contenido
                                            </button>

                                            {/* Block Type Menu */}
                                            {showBlockTypeMenu === section.id && (
                                                <div className="absolute bottom-full left-0 right-0 mb-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 p-2">
                                                    <div className="grid grid-cols-2 gap-1">
                                                        {BLOCK_TYPES.map(({ type, label, icon: Icon, description }) => (
                                                            <button
                                                                key={type}
                                                                onClick={() => addBlock(section.id, type)}
                                                                className="flex items-center gap-2 p-2 text-left hover:bg-blue-50 rounded-md transition-colors group"
                                                            >
                                                                <Icon size={14} className="text-gray-400 group-hover:text-blue-500" />
                                                                <div>
                                                                    <div className="text-xs font-medium text-gray-700">{label}</div>
                                                                    <div className="text-[9px] text-gray-400">{description}</div>
                                                                </div>
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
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
