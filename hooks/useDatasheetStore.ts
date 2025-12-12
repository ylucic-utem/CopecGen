/**
 * Zustand store for datasheet state management
 * Centralized state with persistence and history
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DatasheetData, StyleConfig, LayoutImage, SpecSection } from '../types';
import { INITIAL_DATA, INITIAL_STYLE } from '../constants';

interface DatasheetState {
    // Data
    data: DatasheetData;
    styleConfig: StyleConfig;

    // History for undo/redo (optional enhancement)
    history: DatasheetData[];
    historyIndex: number;

    // Actions for data
    setData: (data: DatasheetData) => void;
    updateData: (partial: Partial<DatasheetData>) => void;
    resetData: () => void;

    // Actions for style
    setStyleConfig: (config: StyleConfig) => void;
    updateStyleConfig: (partial: Partial<StyleConfig>) => void;
    resetStyleConfig: () => void;

    // Layout image actions
    addLayoutImage: (image: LayoutImage) => void;
    updateLayoutImage: (id: string, updates: Partial<LayoutImage>) => void;
    removeLayoutImage: (id: string) => void;

    // Applications actions
    addApplication: (app: string) => void;
    updateApplication: (index: number, value: string) => void;
    removeApplication: (index: number) => void;

    // Specs actions
    addSpecSection: (section: SpecSection) => void;
    updateSpecSection: (id: string, updates: Partial<SpecSection>) => void;
    removeSpecSection: (id: string) => void;
    addSpecItem: (sectionId: string, item: { id: string; label: string; value: string }) => void;
    updateSpecItem: (sectionId: string, itemId: string, field: 'label' | 'value', value: string) => void;
    removeSpecItem: (sectionId: string, itemId: string) => void;

    // Features actions
    addFeature: (feature: string) => void;
    updateFeature: (index: number, value: string) => void;
    removeFeature: (index: number) => void;

    // Import/Export
    importFromJson: (json: { data: DatasheetData; styleConfig: StyleConfig }) => void;
    exportToJson: () => { data: DatasheetData; styleConfig: StyleConfig };
}

export const useDatasheetStore = create<DatasheetState>()(
    persist(
        (set, get) => ({
            // Initial state
            data: INITIAL_DATA,
            styleConfig: INITIAL_STYLE,
            history: [],
            historyIndex: -1,

            // Data actions
            setData: (data) => set({ data }),

            updateData: (partial) => set((state) => ({
                data: { ...state.data, ...partial }
            })),

            resetData: () => set({ data: INITIAL_DATA }),

            // Style actions
            setStyleConfig: (styleConfig) => set({ styleConfig }),

            updateStyleConfig: (partial) => set((state) => ({
                styleConfig: { ...state.styleConfig, ...partial }
            })),

            resetStyleConfig: () => set({ styleConfig: INITIAL_STYLE }),

            // Layout image actions
            addLayoutImage: (image) => set((state) => ({
                data: {
                    ...state.data,
                    layoutImages: [...state.data.layoutImages, image]
                }
            })),

            updateLayoutImage: (id, updates) => set((state) => ({
                data: {
                    ...state.data,
                    layoutImages: state.data.layoutImages.map((img) =>
                        img.id === id ? { ...img, ...updates } : img
                    )
                }
            })),

            removeLayoutImage: (id) => set((state) => ({
                data: {
                    ...state.data,
                    layoutImages: state.data.layoutImages.filter((img) => img.id !== id)
                }
            })),

            // Applications actions
            addApplication: (app) => set((state) => ({
                data: {
                    ...state.data,
                    applications: [...state.data.applications, app]
                }
            })),

            updateApplication: (index, value) => set((state) => {
                const newApps = [...state.data.applications];
                newApps[index] = value;
                return { data: { ...state.data, applications: newApps } };
            }),

            removeApplication: (index) => set((state) => ({
                data: {
                    ...state.data,
                    applications: state.data.applications.filter((_, i) => i !== index)
                }
            })),

            // Specs actions
            addSpecSection: (section) => set((state) => ({
                data: {
                    ...state.data,
                    specs: [...state.data.specs, section]
                }
            })),

            updateSpecSection: (id, updates) => set((state) => ({
                data: {
                    ...state.data,
                    specs: state.data.specs.map((section) =>
                        section.id === id ? { ...section, ...updates } : section
                    )
                }
            })),

            removeSpecSection: (id) => set((state) => ({
                data: {
                    ...state.data,
                    specs: state.data.specs.filter((section) => section.id !== id)
                }
            })),

            addSpecItem: (sectionId, item) => set((state) => ({
                data: {
                    ...state.data,
                    specs: state.data.specs.map((section) =>
                        section.id === sectionId
                            ? { ...section, items: [...section.items, item] }
                            : section
                    )
                }
            })),

            updateSpecItem: (sectionId, itemId, field, value) => set((state) => ({
                data: {
                    ...state.data,
                    specs: state.data.specs.map((section) =>
                        section.id === sectionId
                            ? {
                                ...section,
                                items: section.items.map((item) =>
                                    item.id === itemId ? { ...item, [field]: value } : item
                                )
                            }
                            : section
                    )
                }
            })),

            removeSpecItem: (sectionId, itemId) => set((state) => ({
                data: {
                    ...state.data,
                    specs: state.data.specs.map((section) =>
                        section.id === sectionId
                            ? { ...section, items: section.items.filter((item) => item.id !== itemId) }
                            : section
                    )
                }
            })),

            // Features actions
            addFeature: (feature) => set((state) => ({
                data: {
                    ...state.data,
                    features: [...state.data.features, feature]
                }
            })),

            updateFeature: (index, value) => set((state) => {
                const newFeatures = [...state.data.features];
                newFeatures[index] = value;
                return { data: { ...state.data, features: newFeatures } };
            }),

            removeFeature: (index) => set((state) => ({
                data: {
                    ...state.data,
                    features: state.data.features.filter((_, i) => i !== index)
                }
            })),

            // Import/Export
            importFromJson: (json) => set({
                data: json.data,
                styleConfig: json.styleConfig
            }),

            exportToJson: () => {
                const state = get();
                return { data: state.data, styleConfig: state.styleConfig };
            }
        }),
        {
            name: 'copec-datasheet-storage',
            partialize: (state) => ({
                data: state.data,
                styleConfig: state.styleConfig
            })
        }
    )
);
