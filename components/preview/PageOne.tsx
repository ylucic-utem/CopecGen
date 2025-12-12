/**
 * Page One Component
 * First page of the datasheet with product intro, description, and main image
 */
import React, { useRef } from 'react';
import { DatasheetData, StyleConfig, LayoutImage } from '../../types';
import { Circle } from 'lucide-react';
import { PageHeader } from './PageHeader';
import { PageFooter } from './PageFooter';
import { DraggableImage } from '../DraggableImage';

interface PageOneProps {
    data: DatasheetData;
    styleConfig: StyleConfig;
    onUpdateLayoutImage?: (id: string, updates: Partial<LayoutImage>) => void;
    containerRef?: React.RefObject<HTMLDivElement>;
}

export const PageOne: React.FC<PageOneProps> = ({
    data,
    styleConfig,
    onUpdateLayoutImage,
    containerRef: externalRef,
}) => {
    const internalRef = useRef<HTMLDivElement>(null);
    const pageRef = externalRef || internalRef;

    const {
        primaryColor,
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

    const primaryHeadingStyle = {
        fontFamily: fontFamilyHeadings,
        color: primaryColor,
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
            data-page="1"
        >
            <PageHeader
                styleConfig={styleConfig}
                headerText={data.headerText}
                headerRightText={data.headerRightText}
            />

            {/* Render Freeform Images for Page 1 */}
            {data.layoutImages
                .filter((img) => img.page === 1)
                .map((img) => (
                    <DraggableImage
                        key={img.id}
                        image={img}
                        containerRef={pageRef as React.RefObject<HTMLDivElement>}
                        onUpdate={handleUpdateLayoutImage}
                    />
                ))}

            <div className="flex-grow z-0 pointer-events-none relative">
                <div className="grid grid-cols-12 gap-8 h-full">
                    {/* Left Column (Content) */}
                    <div className="col-span-12 md:col-span-7">
                        <h1
                            className="text-4xl font-bold uppercase mb-2 leading-tight"
                            style={headingStyle}
                        >
                            {data.title}
                        </h1>

                        {data.subtitle && (
                            <h2 className="text-lg font-medium text-gray-500 mb-8">
                                {data.subtitle}
                            </h2>
                        )}

                        <div className="mb-8">
                            <h3
                                className="text-sm font-bold uppercase tracking-wider mb-3"
                                style={primaryHeadingStyle}
                            >
                                Descripción General:
                            </h3>
                            <p className="text-justify text-gray-600 font-light">
                                {data.generalDescription}
                            </p>
                        </div>

                        <div className="mb-8">
                            <h3
                                className="text-sm font-bold uppercase tracking-wider mb-3"
                                style={primaryHeadingStyle}
                            >
                                Aplicaciones Principales:
                            </h3>
                            <ul className="space-y-2">
                                {data.applications.map((app, i) => (
                                    <li key={i} className="flex items-start gap-3 text-gray-600 font-light">
                                        <span
                                            className="mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0"
                                            style={{ backgroundColor: accentColor }}
                                        />
                                        <span>{app}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {data.features.length > 0 && (
                            <div className="mb-8">
                                <h3
                                    className="text-sm font-bold uppercase tracking-wider mb-3"
                                    style={primaryHeadingStyle}
                                >
                                    Características Destacadas:
                                </h3>
                                <ul className="space-y-2">
                                    {data.features.map((feat, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-600 font-light">
                                            <span
                                                className="mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0"
                                                style={{ backgroundColor: secondaryColor }}
                                            />
                                            <span>{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Right Column (Visuals) */}
                    <div className="col-span-12 md:col-span-5 flex flex-col justify-start pt-8">
                        {/* Swiss Style Graphic Element */}
                        <div className="w-16 h-2 mb-6" style={{ backgroundColor: primaryColor }} />

                        {data.mainImage ? (
                            <div className="border-4 border-gray-100 p-2 bg-white shadow-sm mb-4 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                                <img
                                    src={data.mainImage.url}
                                    alt="Main Product"
                                    className="w-full h-auto object-contain"
                                />
                                <p className="text-[10px] text-center text-gray-400 mt-2 uppercase tracking-wide">
                                    (Imagen Referencial)
                                </p>
                            </div>
                        ) : (
                            <div className="w-full aspect-square bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-300 print:hidden">
                                Fixed Main Image Area
                            </div>
                        )}

                        {/* Secondary decorative elements */}
                        <div className="mt-auto opacity-10">
                            <Circle size={120} strokeWidth={4} color={secondaryColor} />
                        </div>
                    </div>
                </div>
            </div>

            <PageFooter
                footerText={data.footerText}
                pageNumber={1}
                styleConfig={styleConfig}
            />
        </div>
    );
};
