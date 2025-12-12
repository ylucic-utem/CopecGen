/**
 * List Items Editor
 * Reusable component for editing lists (applications, features, etc.)
 */
import React from 'react';
import { Plus, Trash2, GripVertical } from 'lucide-react';

interface ListItemsEditorProps {
    title: string;
    icon?: React.ReactNode;
    items: string[];
    placeholder?: string;
    onAdd: () => void;
    onUpdate: (index: number, value: string) => void;
    onRemove: (index: number) => void;
    maxItems?: number;
    accentColor?: string;
}

export const ListItemsEditor: React.FC<ListItemsEditorProps> = ({
    title,
    icon,
    items,
    placeholder = "Enter item...",
    onAdd,
    onUpdate,
    onRemove,
    maxItems = 10,
    accentColor = '#00A6DD',
}) => {
    const canAddMore = items.length < maxItems;

    return (
        <section className="space-y-3">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    {icon}
                    <h3 className="text-sm uppercase tracking-wider text-gray-500 font-bold">
                        {title}
                    </h3>
                    <span className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                        {items.length}/{maxItems}
                    </span>
                </div>
                <button
                    onClick={onAdd}
                    disabled={!canAddMore}
                    className={`flex items-center gap-1 px-2 py-1 text-xs rounded-md transition-colors
                    ${canAddMore
                            ? 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                            : 'bg-gray-50 text-gray-300 cursor-not-allowed'}`}
                >
                    <Plus size={14} />
                    Add
                </button>
            </div>

            <div className="space-y-2">
                {items.length === 0 ? (
                    <div className="text-center py-4 text-xs text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                        No items yet. Click "Add" to create one.
                    </div>
                ) : (
                    items.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-2 group"
                        >
                            {/* Drag Handle (visual only for now) */}
                            <div className="opacity-30 group-hover:opacity-60 cursor-grab">
                                <GripVertical size={14} className="text-gray-400" />
                            </div>

                            {/* Bullet indicator */}
                            <div
                                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                style={{ backgroundColor: accentColor }}
                            />

                            {/* Input */}
                            <input
                                type="text"
                                value={item}
                                onChange={(e) => onUpdate(index, e.target.value)}
                                placeholder={placeholder}
                                className="flex-1 px-2 py-1.5 text-sm border border-gray-200 rounded-md bg-white
                         focus:border-blue-400 focus:ring-1 focus:ring-blue-100 focus:outline-none
                         transition-all placeholder:text-gray-300"
                            />

                            {/* Delete button */}
                            <button
                                onClick={() => onRemove(index)}
                                className="p-1 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                                title="Remove item"
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
};
