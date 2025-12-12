/**
 * EditorPanel - Refactored
 * Main editor sidebar composed of modular subcomponents
 */
import React, { useState, useCallback } from 'react';
import { DatasheetData, StyleConfig } from '../types';
import {
  DesignControls,
  ProductInfoEditor,
  ListItemsEditor,
  ImageManager
} from './editor';
import { SpecificationsEditorV2 } from './editor/SpecificationsEditorV2';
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

// Section wrapper component - defined OUTSIDE EditorPanel to prevent recreation on every render
interface SectionProps {
  id: SectionKey;
  children: React.ReactNode;
  isCollapsed: boolean;
  onToggle: (id: SectionKey) => void;
}

const Section: React.FC<SectionProps> = React.memo(({ id, children, isCollapsed, onToggle }) => {
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      {!isCollapsed && (
        <div className="p-5">
          {children}
        </div>
      )}
      {isCollapsed && (
        <button
          onClick={() => onToggle(id)}
          className="w-full p-3 text-xs text-gray-400 hover:text-gray-600 hover:bg-gray-50 text-left flex items-center gap-2 transition-colors"
        >
          <ChevronDown size={14} />
          Click to expand {id}
        </button>
      )}
    </div>
  );
});

Section.displayName = 'Section';

export const EditorPanel: React.FC<EditorPanelProps> = ({
  data,
  styleConfig,
  onUpdateData,
  onUpdateStyle,
}) => {
  const [collapsedSections, setCollapsedSections] = useState<Set<SectionKey>>(new Set());
  const [isMinimized, setIsMinimized] = useState(false);

  const toggleSection = useCallback((section: SectionKey) => {
    setCollapsedSections(prev => {
      const newCollapsed = new Set(prev);
      if (newCollapsed.has(section)) {
        newCollapsed.delete(section);
      } else {
        newCollapsed.add(section);
      }
      return newCollapsed;
    });
  }, []);

  const handleUpdateData = useCallback((updates: Partial<DatasheetData>) => {
    onUpdateData({ ...data, ...updates });
  }, [data, onUpdateData]);

  const handleUpdateStyle = useCallback((updates: Partial<StyleConfig>) => {
    onUpdateStyle({ ...styleConfig, ...updates });
  }, [styleConfig, onUpdateStyle]);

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
        <Section id="design" isCollapsed={collapsedSections.has('design')} onToggle={toggleSection}>
          <DesignControls
            styleConfig={styleConfig}
            onUpdateStyle={handleUpdateStyle}
            onReset={() => onUpdateStyle(INITIAL_STYLE)}
          />
        </Section>

        {/* Product Info */}
        <Section id="product" isCollapsed={collapsedSections.has('product')} onToggle={toggleSection}>
          <ProductInfoEditor
            data={data}
            onUpdateData={handleUpdateData}
          />
        </Section>

        {/* Applications */}
        <Section id="applications" isCollapsed={collapsedSections.has('applications')} onToggle={toggleSection}>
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
        <Section id="features" isCollapsed={collapsedSections.has('features')} onToggle={toggleSection}>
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
        <Section id="images" isCollapsed={collapsedSections.has('images')} onToggle={toggleSection}>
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

        {/* Specifications - V2 with rich content blocks */}
        <Section id="specs" isCollapsed={collapsedSections.has('specs')} onToggle={toggleSection}>
          <SpecificationsEditorV2
            specs={data.specs}
            styleConfig={styleConfig}
            onUpdateSpecs={(specs) => handleUpdateData({ specs })}
          />
        </Section>
      </div>
    </div>
  );
};
