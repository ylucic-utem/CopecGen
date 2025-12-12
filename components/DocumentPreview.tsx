/**
 * DocumentPreview - Refactored
 * Main preview container that renders both pages
 * Uses modular PageOne and PageTwo components
 */
import React, { useRef, forwardRef, useImperativeHandle } from 'react';
import { DatasheetData, StyleConfig, LayoutImage } from '../types';
import { PageOne, PageTwo } from './preview';

interface DocumentPreviewProps {
  data: DatasheetData;
  styleConfig: StyleConfig;
  onUpdateData?: (data: DatasheetData) => void;
}

export interface DocumentPreviewHandle {
  getPageElements: () => HTMLElement[];
}

export const DocumentPreview = forwardRef<DocumentPreviewHandle, DocumentPreviewProps>(
  ({ data, styleConfig, onUpdateData }, ref) => {
    const page1Ref = useRef<HTMLDivElement>(null);
    const page2Ref = useRef<HTMLDivElement>(null);

    // Expose method to get page elements for PDF export
    useImperativeHandle(ref, () => ({
      getPageElements: () => {
        const elements: HTMLElement[] = [];
        if (page1Ref.current) elements.push(page1Ref.current);
        if (page2Ref.current) elements.push(page2Ref.current);
        return elements;
      },
    }));

    const handleUpdateLayoutImage = (id: string, updates: Partial<LayoutImage>) => {
      if (!onUpdateData) return;
      const newLayoutImages = data.layoutImages.map((img) =>
        img.id === id ? { ...img, ...updates } : img
      );
      onUpdateData({ ...data, layoutImages: newLayoutImages });
    };

    return (
      <div className="flex flex-col gap-8 print:block print:gap-0">
        {/* PAGE 1 */}
        <PageOne
          data={data}
          styleConfig={styleConfig}
          onUpdateLayoutImage={handleUpdateLayoutImage}
          containerRef={page1Ref}
        />

        {/* PAGE 2 */}
        <PageTwo
          data={data}
          styleConfig={styleConfig}
          onUpdateLayoutImage={handleUpdateLayoutImage}
          containerRef={page2Ref}
        />
      </div>
    );
  }
);

DocumentPreview.displayName = 'DocumentPreview';
