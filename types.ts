export interface DatasheetImage {
  id: string;
  url: string;
  caption?: string;
}

export interface LayoutImage {
  id: string;
  url: string;
  page: 1 | 2;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  width: number; // percentage 0-100 relative to page width
  aspectRatio: number; // width / height
}

export interface SpecItem {
  id: string;
  label: string;
  value: string;
}

// New: Stat/Metric for visual cards (e.g., tank volumes)
export interface SpecStat {
  id: string;
  value: string;       // e.g., "10 m³"
  label: string;       // e.g., "Aceites Nuevos"
  sublabel?: string;   // e.g., "×4 unidades"
  highlight?: boolean; // Make it stand out
}

// New: Rich content block for flexible specifications
export interface SpecContentBlock {
  id: string;
  type: 'paragraph' | 'list' | 'stats' | 'subheading' | 'keyvalue';
  // For paragraph and subheading
  content?: string;
  // For list type
  items?: string[];
  // For stats type (visual cards)
  stats?: SpecStat[];
  // For keyvalue type (label: value pairs)
  keyValues?: { label: string; value: string }[];
}

export interface SpecSection {
  id: string;
  title: string;
  icon?: string;                  // Icon identifier (optional)
  items: SpecItem[];              // Legacy key-value pairs
  blocks?: SpecContentBlock[];    // New: Rich content blocks
}

export interface DatasheetData {
  title: string;
  subtitle: string;
  headerText: string; // Left header text
  headerRightText: string; // Right header text (e.g., year)
  generalDescription: string;
  applications: string[];
  mainImage: DatasheetImage | null;
  secondaryImages: DatasheetImage[];
  layoutImages: LayoutImage[];
  specs: SpecSection[];
  features: string[]; // For bullet points like "Safety", "Access", etc.
  footerText: string;
}

export interface PageDesignConfig {
  headerHeight: number; // in pixels
  footerHeight: number; // in pixels
  headerTextColor: string;
  headerFontSize: number;
  footerTextColor: string;
  footerFontSize: number;
  backgroundType: 'color' | 'gradient' | 'image';
  backgroundImage: string | null;
  backgroundGradient: string; // e.g. "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)"
  backgroundColor: string;
}

export interface StyleConfig {
  primaryColor: string; // Copec Red
  secondaryColor: string; // Copec Blue
  accentColor: string; // Copec Light Blue
  fontFamilyHeadings: string; // Nunito (closest to Gotham Rounded)
  fontFamilyBody: string; // Barlow
  baseFontSize: number; // 14px default
  pageDesign: PageDesignConfig;
}

export const COPEC_COLORS = {
  red: '#D21611',
  blue: '#072C54',
  lightBlue: '#00A6DD',
  gray: '#F3F4F6',
  textDark: '#333333'
};
