/**
 * Page Header Component
 * COPEC-branded header with diagonal slash design
 */
import React from 'react';
import { StyleConfig } from '../../types';

interface PageHeaderProps {
    styleConfig: StyleConfig;
    headerText?: string;
    headerRightText?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
    styleConfig,
    headerText = "Ficha Técnica",
    headerRightText = ""
}) => {
    const { primaryColor, fontFamilyHeadings, pageDesign } = styleConfig;
    const height = pageDesign?.headerHeight || 96;

    return (
        <div
            className="w-full relative mb-8 pointer-events-none print:h-20 z-50 flex flex-col justify-end"
            style={{ height: `${height}px` }}
        >
            <div
                className="flex justify-between items-end pb-4 border-b-2 w-full"
                style={{ borderColor: '#e5e5e5' }}
            >
                {/* Left - Custom Text */}
                <div
                    className="tracking-widest uppercase font-semibold"
                    style={{
                        color: pageDesign?.headerTextColor || '#9ca3af',
                        fontSize: `${pageDesign?.headerFontSize || 12}px`
                    }}
                >
                    {headerText}
                </div>

                {/* Right - Custom Text */}
                <div
                    className="tracking-widest uppercase font-semibold"
                    style={{
                        fontFamily: fontFamilyHeadings,
                        color: pageDesign?.headerTextColor || '#9ca3af',
                        fontSize: `${pageDesign?.headerFontSize || 12}px`
                    }}
                >
                    {headerRightText}
                </div>
            </div>
        </div>
    );
};
