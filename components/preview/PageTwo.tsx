/**
 * Page Two Component
 * Second page of the datasheet with technical specifications
 */
import React, { useRef } from 'react';
import { DatasheetData, StyleConfig, LayoutImage } from '../../types';
import { PageHeader } from './PageHeader';
import { PageFooter } from './PageFooter';
import { DraggableImage } from '../DraggableImage';

interface PageTwoProps {
    data: DatasheetData;
    styleConfig: StyleConfig;
    onUpdateLayoutImage?: (id: string, updates: Partial<LayoutImage>) => void;
    containerRef?: React.RefObject<HTMLDivElement>;
}

export const PageTwo: React.FC<PageTwoProps> = ({
    data,
    styleConfig,
    onUpdateLayoutImage,
    containerRef: externalRef,
}) => {
    const internalRef = useRef<HTMLDivElement>(null);
    const pageRef = externalRef || internalRef;

    const {
        secondaryColor,
        accentColor,
        fontFamilyHeadings,
        fontFamilyBody,
        baseFontSize,
        pageDesign
    } = styleConfig;

    const containerStyle: React.CSSProperties = {
        fontFamily: fontFamilyBody,
        fontSize: `${baseFontSize}px`,
        color: '#333',
        lineHeight: 1.5,
    };

    // Apply Background Styles
    if (pageDesign) {
        if (pageDesign.backgroundType === 'color') {
            containerStyle.backgroundColor = pageDesign.backgroundColor;
        } else if (pageDesign.backgroundType === 'gradient') {
            containerStyle.background = pageDesign.backgroundGradient;
        } else if (pageDesign.backgroundType === 'image' && pageDesign.backgroundImage) {
            containerStyle.backgroundImage = `url(${pageDesign.backgroundImage})`;
            containerStyle.backgroundSize = 'cover';
            containerStyle.backgroundPosition = 'center';
        }
    }

    const headingStyle = {
        fontFamily: fontFamilyHeadings,
        color: secondaryColor,
    };

    const handleUpdateLayoutImage = (id: string, updates: Partial<LayoutImage>) => {
        if (onUpdateLayoutImage) {
            onUpdateLayoutImage(id, updates);
        }
    };

    return (
        <div
            ref={pageRef as React.RefObject<HTMLDivElement>}
            className="preview-page bg-white relative shadow-lg print-shadow-none print:shadow-none p-12 flex flex-col page-break overflow-hidden"
            style={containerStyle}
            data-page="2"
        >
            <PageHeader
                styleConfig={styleConfig}
                headerText={data.headerText}
                headerRightText={data.headerRightText}
            />

            {/* Render Freeform Images for Page 2 */}
            {data.layoutImages
                .filter((img) => img.page === 2)
                .map((img) => (
                    <DraggableImage
                        key={img.id}
                        image={img}
                        containerRef={pageRef as React.RefObject<HTMLDivElement>}
                        onUpdate={handleUpdateLayoutImage}
                    />
                ))}

            <div className="flex-grow z-0 pointer-events-none relative">
                <h2
                    className="text-2xl font-bold uppercase mb-8 pb-4 border-b"
                    style={headingStyle}
                >
                    Especificaciones Técnicas Estándar
                </h2>

                <div className="grid grid-cols-1 gap-8">
                    {data.specs.map((section) => (
                        <div key={section.id} className="mb-2 break-inside-avoid">
                            <div className="flex items-center gap-3 mb-4">
                                <div
                                    className="h-8 w-1"
                                    style={{ backgroundColor: accentColor }}
                                />
                                <h3
                                    className="text-lg font-bold"
                                    style={{ color: '#333', fontFamily: fontFamilyHeadings }}
                                >
                                    {section.title}
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 ml-4">
                                {section.items.map((item) => (
                                    <div key={item.id} className="border-b border-gray-100 pb-2">
                                        <span
                                            className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1"
                                            style={{ color: secondaryColor }}
                                        >
                                            {item.label}
                                        </span>
                                        <span className="block text-gray-700 font-light">
                                            {item.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Optional secondary images grid */}
                {data.secondaryImages.length > 0 && (
                    <div className="mt-8 grid grid-cols-3 gap-4">
                        {data.secondaryImages.map((img) => (
                            <div key={img.id} className="aspect-video bg-gray-50 border overflow-hidden">
                                <img src={img.url} className="w-full h-full object-cover" alt="" />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <PageFooter
                footerText={data.footerText}
                pageNumber={2}
                styleConfig={styleConfig}
            />
        </div>
    );
};
