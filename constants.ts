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
      title: "1. Zona de Almacenamiento (Patio de Estanques)",
      items: [],
      blocks: [
        {
          id: "s1-b1",
          type: "subheading" as const,
          content: "Configuración Típica"
        },
        {
          id: "s1-b2",
          type: "paragraph" as const,
          content: "Diseño modular que suele considerar estanques para aceites nuevos, refrigerantes nuevos y gestión de aceites usados."
        },
        {
          id: "s1-b3",
          type: "stats" as const,
          stats: [
            { id: "stat1", value: "10 m³", label: "Aceites Nuevos", sublabel: "×4 unidades" },
            { id: "stat2", value: "10 m³", label: "Refrigerante Nuevo", sublabel: "×1 unidad" },
            { id: "stat3", value: "20 m³", label: "Aceite Usado", sublabel: "×1 unidad", highlight: true },
            { id: "stat4", value: "10 m³", label: "Refrigerante Usado", sublabel: "×1 unidad" }
          ]
        },
        {
          id: "s1-b4",
          type: "subheading" as const,
          content: "Características Adicionales"
        },
        {
          id: "s1-b5",
          type: "list" as const,
          items: [
            "Seguridad Ambiental: Pretiles de contención de derrames (capacidad 110% del volumen).",
            "Acceso: Sistema de pasarelas, escaleras y barandas industriales para acceso seguro a manholes y venteos."
          ]
        }
      ]
    },
    {
      id: "s2",
      title: "2. Sala de Bombas y Microfiltrado",
      items: [],
      blocks: [
        {
          id: "s2-b1",
          type: "keyvalue" as const,
          keyValues: [
            { label: "Estructura", value: "Contenedor tipo marítimo (40 pies) acondicionado para equipos de bombeo" }
          ]
        },
        {
          id: "s2-b2",
          type: "subheading" as const,
          content: "Equipamiento"
        },
        {
          id: "s2-b3",
          type: "list" as const,
          items: [
            "Manifolds de válvulas para descarga de camión y trasvasije.",
            "Skid de bombas neumáticas y/o eléctricas.",
            "Sistemas de Microfiltrado integrados a la línea de descarga/impulsión.",
            "Sistema Eléctrico de energía e iluminación."
          ]
        }
      ]
    },
    {
      id: "s3",
      title: "3. Sistema de Distribución",
      items: [],
      blocks: [
        {
          id: "s3-b1",
          type: "keyvalue" as const,
          keyValues: [
            { label: "Piping", value: "Red de tuberías para descarga y distribución desde estanque a rack" },
            { label: "Rack de Distribución", value: "Estructura metálica con carretes retráctiles y pistolas de alto caudal" }
          ]
        },
        {
          id: "s3-b2",
          type: "paragraph" as const,
          content: "Metraje y costo final de estos ítems a evaluar de acuerdo a condiciones del terreno y trazado específico del proyecto."
        }
      ]
    }
  ],
  footerText: "COPEC S.A. | Ingeniería y Lubrificación | www.copec.cl"
};
