/**
 * Page Footer Component
 * Consistent footer with branding and page number
 */
import React from 'react';
import { StyleConfig } from '../../types';

interface PageFooterProps {
    footerText: string;
    pageNumber: number;
    styleConfig: StyleConfig;
}

export const PageFooter: React.FC<PageFooterProps> = ({
    footerText,
    pageNumber,
    styleConfig
}) => {
    const { primaryColor, pageDesign } = styleConfig;
    const height = pageDesign?.footerHeight || 64;

    return (
        <div
            className="absolute bottom-0 left-0 w-full flex items-center justify-between px-12 border-t pointer-events-none print:h-12 print:px-8"
            style={{
                borderColor: '#e5e5e5',
                height: `${height}px`
            }}
        >
            <span
                className="font-medium tracking-wide"
                style={{
                    color: pageDesign?.footerTextColor || '#9ca3af',
                    fontSize: `${pageDesign?.footerFontSize || 12}px`
                }}
            >
                {footerText || "COPEC S.A. | www.copec.cl"}
            </span>

            <div className="flex items-center gap-4">
                <span
                    className="font-medium tracking-wide"
                    style={{
                        color: pageDesign?.footerTextColor || '#9ca3af',
                        fontSize: `${pageDesign?.footerFontSize || 12}px`
                    }}
                >
                    {pageNumber}
                </span>
                <img
                    src="/assets/copec_logo_small.png"
                    alt="Copec"
                    className="h-6 opacity-80 mix-blend-multiply"
                    onError={(e) => e.currentTarget.style.display = 'none'}
                />
            </div>
        </div>
    );
};
