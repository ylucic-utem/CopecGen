/**
 * COPEC Design Tokens
 * Based on the COPEC Brandbook guidelines
 */

// Primary brand colors
export const COPEC_COLORS = {
    // Brand primaries
    red: '#D21611',
    blue: '#072C54',
    lightBlue: '#00A6DD',

    // Supporting colors
    darkGray: '#333333',
    mediumGray: '#666666',
    lightGray: '#999999',
    borderGray: '#E5E5E5',
    bgGray: '#F5F5F5',
    white: '#FFFFFF',

    // Semantic
    success: '#28a745',
    warning: '#ffc107',
    error: '#dc3545',
} as const;

// Typography configuration
export const TYPOGRAPHY = {
    fonts: {
        headings: "'Nunito', 'Gotham Rounded', sans-serif",
        body: "'Barlow', 'Helvetica Neue', Arial, sans-serif",
    },
    sizes: {
        xs: 10,
        sm: 12,
        base: 14,
        md: 16,
        lg: 18,
        xl: 24,
        '2xl': 30,
        '3xl': 36,
        '4xl': 48,
    },
    weights: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
    },
    lineHeights: {
        tight: 1.2,
        normal: 1.5,
        relaxed: 1.75,
    },
} as const;

// Page dimensions for print
export const PAGE_SIZES = {
    letter: {
        width: 8.5, // inches
        height: 11,
        widthMm: 215.9,
        heightMm: 279.4,
        widthPx: 816, // at 96dpi
        heightPx: 1056,
    },
    a4: {
        width: 8.27,
        height: 11.69,
        widthMm: 210,
        heightMm: 297,
        widthPx: 794,
        heightPx: 1123,
    },
} as const;

// Spacing system (in points/pixels)
export const SPACING = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    '2xl': 32,
    '3xl': 48,
    '4xl': 64,
} as const;

// Document-specific styles
export const DOCUMENT_STYLES = {
    page: {
        paddingTop: 48,
        paddingBottom: 64,
        paddingLeft: 48,
        paddingRight: 48,
    },
    header: {
        height: 96,
        marginBottom: 32,
    },
    footer: {
        height: 64,
    },
    mainImage: {
        maxWidth: '100%',
        borderWidth: 4,
    },
    specSection: {
        marginBottom: 24,
        accentBarWidth: 4,
        accentBarHeight: 32,
    },
} as const;

// Export preset configurations
export const PRESET_STYLES = {
    copecClassic: {
        primaryColor: COPEC_COLORS.red,
        secondaryColor: COPEC_COLORS.blue,
        accentColor: COPEC_COLORS.lightBlue,
        fontFamilyHeadings: TYPOGRAPHY.fonts.headings,
        fontFamilyBody: TYPOGRAPHY.fonts.body,
        baseFontSize: TYPOGRAPHY.sizes.base,
    },
    minimal: {
        primaryColor: COPEC_COLORS.darkGray,
        secondaryColor: COPEC_COLORS.mediumGray,
        accentColor: COPEC_COLORS.lightGray,
        fontFamilyHeadings: TYPOGRAPHY.fonts.headings,
        fontFamilyBody: TYPOGRAPHY.fonts.body,
        baseFontSize: TYPOGRAPHY.sizes.base,
    },
    industrial: {
        primaryColor: '#ff6600',
        secondaryColor: '#1a1a2e',
        accentColor: '#ffc107',
        fontFamilyHeadings: TYPOGRAPHY.fonts.headings,
        fontFamilyBody: TYPOGRAPHY.fonts.body,
        baseFontSize: TYPOGRAPHY.sizes.base,
    },
} as const;
