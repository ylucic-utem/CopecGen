/**
 * EditorPanel - Refactored
 * Main editor sidebar composed of modular subcomponents
 */
import React, { useState } from 'react';
import { DatasheetData, StyleConfig } from '../types';
import {
  DesignControls,
  ProductInfoEditor,
  ListItemsEditor,
  SpecificationsEditor,
  ImageManager
} from './editor';
import { INITIAL_STYLE } from '../constants';
import {
  PanelLeftClose,
  PanelLeft,
  Crosshair,
  Star,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface EditorPanelProps {
  data: DatasheetData;
  styleConfig: StyleConfig;
  onUpdateData: (newData: DatasheetData) => void;
  onUpdateStyle: (newStyle: StyleConfig) => void;
}

type SectionKey = 'design' | 'product' | 'applications' | 'features' | 'images' | 'specs';

export const EditorPanel: React.FC<EditorPanelProps> = ({
  data,
  styleConfig,
  onUpdateData,
  onUpdateStyle,
}) => {
  const [collapsedSections, setCollapsedSections] = useState<Set<SectionKey>>(new Set());
  const [isMinimized, setIsMinimized] = useState(false);

  const toggleSection = (section: SectionKey) => {
    const newCollapsed = new Set(collapsedSections);
    if (newCollapsed.has(section)) {
      newCollapsed.delete(section);
    } else {
      newCollapsed.add(section);
    }
    setCollapsedSections(newCollapsed);
  };

  const handleUpdateData = (updates: Partial<DatasheetData>) => {
    onUpdateData({ ...data, ...updates });
  };

  const handleUpdateStyle = (updates: Partial<StyleConfig>) => {
    onUpdateStyle({ ...styleConfig, ...updates });
  };

  // Section wrapper component
  const Section: React.FC<{
    id: SectionKey;
    children: React.ReactNode;
  }> = ({ id, children }) => {
    const isCollapsed = collapsedSections.has(id);
    return (
      <div className="border-b border-gray-100 last:border-b-0">
        {!isCollapsed && (
          <div className="p-5">
            {children}
          </div>
        )}
        {isCollapsed && (
          <button
            onClick={() => toggleSection(id)}
            className="w-full p-3 text-xs text-gray-400 hover:text-gray-600 hover:bg-gray-50 text-left flex items-center gap-2 transition-colors"
          >
            <ChevronDown size={14} />
            Click to expand {id}
          </button>
        )}
      </div>
    );
  };

  if (isMinimized) {
    return (
      <div className="h-full w-12 bg-white border-r border-gray-200 flex flex-col items-center py-4">
        <button
          onClick={() => setIsMinimized(false)}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          title="Expand panel"
        >
          <PanelLeft size={20} />
        </button>
      </div>
    );
  }

  return (
    <div className="h-full overflow-hidden bg-white border-r border-gray-200 flex flex-col">
      {/* Panel Header */}
      <div className="flex-shrink-0 h-12 px-4 flex items-center justify-between border-b border-gray-100 bg-gray-50">
        <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
          Editor
        </span>
        <button
          onClick={() => setIsMinimized(true)}
          className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
          title="Minimize panel"
        >
          <PanelLeftClose size={16} />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto custom-scroll">
        {/* Design Controls */}
        <Section id="design">
          <DesignControls
            styleConfig={styleConfig}
            onUpdateStyle={handleUpdateStyle}
            onReset={() => onUpdateStyle(INITIAL_STYLE)}
          />
        </Section>

        {/* Product Info */}
        <Section id="product">
          <ProductInfoEditor
            data={data}
            onUpdateData={handleUpdateData}
          />
        </Section>

        {/* Applications */}
        <Section id="applications">
          <ListItemsEditor
            title="Applications"
            icon={<Crosshair size={16} className="text-blue-500" />}
            items={data.applications}
            placeholder="Enter application..."
            accentColor={styleConfig.accentColor}
            onAdd={() => handleUpdateData({
              applications: [...data.applications, '']
            })}
            onUpdate={(index, value) => {
              const newApps = [...data.applications];
              newApps[index] = value;
              handleUpdateData({ applications: newApps });
            }}
            onRemove={(index) => handleUpdateData({
              applications: data.applications.filter((_, i) => i !== index)
            })}
          />
        </Section>

        {/* Features */}
        <Section id="features">
          <ListItemsEditor
            title="Key Features"
            icon={<Star size={16} className="text-amber-500" />}
            items={data.features}
            placeholder="Enter feature..."
            accentColor={styleConfig.secondaryColor}
            onAdd={() => handleUpdateData({
              features: [...data.features, '']
            })}
            onUpdate={(index, value) => {
              const newFeatures = [...data.features];
              newFeatures[index] = value;
              handleUpdateData({ features: newFeatures });
            }}
            onRemove={(index) => handleUpdateData({
              features: data.features.filter((_, i) => i !== index)
            })}
          />
        </Section>

        {/* Images */}
        <Section id="images">
          <ImageManager
            data={data}
            onSetMainImage={(image) => handleUpdateData({ mainImage: image })}
            onAddLayoutImage={(image) => handleUpdateData({
              layoutImages: [...data.layoutImages, image]
            })}
            onRemoveLayoutImage={(id) => handleUpdateData({
              layoutImages: data.layoutImages.filter((img) => img.id !== id)
            })}
          />
        </Section>

        {/* Specifications */}
        <Section id="specs">
          <SpecificationsEditor
            specs={data.specs}
            styleConfig={styleConfig}
            onAddSection={() => handleUpdateData({
              specs: [...data.specs, {
                id: Date.now().toString(),
                title: 'New Section',
                items: []
              }]
            })}
            onUpdateSectionTitle={(id, title) => handleUpdateData({
              specs: data.specs.map(s => s.id === id ? { ...s, title } : s)
            })}
            onRemoveSection={(id) => handleUpdateData({
              specs: data.specs.filter(s => s.id !== id)
            })}
            onAddItem={(sectionId) => handleUpdateData({
              specs: data.specs.map(s => s.id === sectionId
                ? { ...s, items: [...s.items, { id: Date.now().toString(), label: 'Feature', value: 'Value' }] }
                : s
              )
            })}
            onUpdateItem={(sectionId, itemId, field, value) => handleUpdateData({
              specs: data.specs.map(s => s.id === sectionId
                ? { ...s, items: s.items.map(i => i.id === itemId ? { ...i, [field]: value } : i) }
                : s
              )
            })}
            onRemoveItem={(sectionId, itemId) => handleUpdateData({
              specs: data.specs.map(s => s.id === sectionId
                ? { ...s, items: s.items.filter(i => i.id !== itemId) }
                : s
              )
            })}
          />
        </Section>
      </div>
    </div>
  );
};
