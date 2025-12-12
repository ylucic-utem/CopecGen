import { DatasheetData, StyleConfig, COPEC_COLORS } from './types';

export const INITIAL_STYLE: StyleConfig = {
  primaryColor: COPEC_COLORS.red,
  secondaryColor: COPEC_COLORS.blue,
  accentColor: COPEC_COLORS.lightBlue,
  fontFamilyHeadings: "'Nunito', sans-serif",
  fontFamilyBody: "'Barlow', sans-serif",
  baseFontSize: 14,
  pageDesign: {
    headerHeight: 120, // Default estimated height
    footerHeight: 80,  // Default estimated height
    headerTextColor: '#9ca3af', // gray-400
    headerFontSize: 12,
    footerTextColor: '#9ca3af', // gray-400
    footerFontSize: 12,
    backgroundType: 'color',
    backgroundImage: null,
    backgroundGradient: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    backgroundColor: '#ffffff'
  }
};

export const INITIAL_DATA: DatasheetData = {
  title: "LUBRICANTERA COMPLETA",
  subtitle: "Infraestructura Industrial de Gran Escala",
  headerText: "Ficha Técnica",
  headerRightText: "2025", // Default value
  generalDescription: "Infraestructura industrial fija de gran escala, diseñada para el almacenamiento masivo con estanques horizontales de pared simple y sin aislación térmica, gestión y distribución centralizada de lubricantes y refrigerantes a granel. Esta solución segrega el almacenamiento (patio de estanques) de la impulsión (sala de bombas), interconectados mediante un sistema de piping aéreo y pasarelas de operación, ideal para faenas con alto consumo de flota pesada.",
  applications: [
    "Talleres de mantenimiento de gran envergadura (Truck Shops de minería).",
    "Centros de lubricación centralizados.",
    "Puntos de abastecimiento para flotas de alto consumo."
  ],
  mainImage: null,
  secondaryImages: [],
  layoutImages: [],
  features: [
    "Diseño modular con estanques independientes.",
    "Pretiles de contención de derrames (110% capacidad).",
    "Sistema de pasarelas y barandas industriales.",
    "Contenedor marítimo acondicionado para bombas.",
    "Sistemas de microfiltrado integrados."
  ],
  specs: [
    {
      id: "s1",
      title: "1. Zona de Almacenamiento",
      items: [
        { id: "s1-1", label: "Estanques Aceite Nuevo", value: "4 unidades de 10 m3" },
        { id: "s1-2", label: "Estanque Refrigerante", value: "1 unidad de 10 m3" },
        { id: "s1-3", label: "Estanque Aceite Usado", value: "1 unidad de 20 m3" }
      ]
    },
    {
      id: "s2",
      title: "2. Sala de Bombas",
      items: [
        { id: "s2-1", label: "Estructura", value: "Contenedor 40 pies acondicionado" },
        { id: "s2-2", label: "Equipamiento", value: "Manifolds, Skids de bombas, Microfiltrado" },
        { id: "s2-3", label: "Energía", value: "Tablero eléctrico e iluminación led" }
      ]
    },
    {
      id: "s3",
      title: "3. Sistema de Distribución",
      items: [
        { id: "s3-1", label: "Piping", value: "Red de tuberías acero carbono" },
        { id: "s3-2", label: "Rack", value: "Estructura metálica con carretes retráctiles" }
      ]
    }
  ],
  footerText: "COPEC S.A. | Ingeniería y Lubrificación | www.copec.cl"
};
