/**
 * Product Info Editor
 * Controls for title, subtitle, and general description
 */
import React from 'react';
import { DatasheetData } from '../../types';
import { Package, FileText } from 'lucide-react';

interface ProductInfoEditorProps {
    data: DatasheetData;
    onUpdateData: (updates: Partial<DatasheetData>) => void;
}

export const ProductInfoEditor: React.FC<ProductInfoEditorProps> = ({
    data,
    onUpdateData,
}) => {
    return (
        <section className="space-y-4">
            <div className="flex items-center gap-2">
                <Package size={16} className="text-blue-500" />
                <h3 className="text-sm uppercase tracking-wider text-gray-500 font-bold">
                    Product Information
                </h3>
            </div>

            <div className="space-y-4">
                {/* Product Name */}
                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Product Name
                    </label>
                    <input
                        type="text"
                        value={data.title}
                        onChange={(e) => onUpdateData({ title: e.target.value })}
                        placeholder="Enter product name..."
                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white shadow-sm 
                     focus:border-blue-400 focus:ring-2 focus:ring-blue-100 focus:outline-none
                     transition-all placeholder:text-gray-300"
                    />
                </div>

                {/* Subtitle */}
                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Subtitle / Category
                    </label>
                    <input
                        type="text"
                        value={data.subtitle}
                        onChange={(e) => onUpdateData({ subtitle: e.target.value })}
                        placeholder="e.g., Infraestructura Industrial de Gran Escala"
                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white shadow-sm 
                     focus:border-blue-400 focus:ring-2 focus:ring-blue-100 focus:outline-none
                     transition-all placeholder:text-gray-300"
                    />
                </div>

                {/* General Description */}
                <div>
                    <div className="flex items-center justify-between mb-1.5">
                        <label className="flex items-center gap-1 text-xs font-medium text-gray-700">
                            <FileText size={12} />
                            General Description
                        </label>
                        <span className="text-[10px] text-gray-400">
                            {data.generalDescription.length} chars
                        </span>
                    </div>
                    <textarea
                        rows={5}
                        value={data.generalDescription}
                        onChange={(e) => onUpdateData({ generalDescription: e.target.value })}
                        placeholder="Describe the product, its purpose, and key benefits..."
                        className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-white shadow-sm 
                     focus:border-blue-400 focus:ring-2 focus:ring-blue-100 focus:outline-none
                     transition-all placeholder:text-gray-300 resize-none"
                    />
                    <p className="mt-1 text-[10px] text-gray-400">
                        This appears prominently on Page 1. Aim for 150-300 characters for optimal layout.
                    </p>
                </div>


            </div>
        </section>
    );
};
