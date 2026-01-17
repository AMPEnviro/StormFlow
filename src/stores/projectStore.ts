import { create } from 'zustand';
import type { ProjectData, DrainageArea, SoilType, LandUse, StormEvent, TR55Results } from '../types';
import { getDefaultStormEvent } from '../data/stormEvents';
import { calculateTR55, estimateFlowParameters } from '../utils/tr55Calculator';

interface ProjectStore extends ProjectData {
  // Actions
  setProjectInfo: (name: string, location: string, engineer: string) => void;
  setDrainageArea: (area: DrainageArea) => void;
  setSoilType: (soil: SoilType) => void;
  addLandUse: (landUse: LandUse) => void;
  updateLandUse: (id: string, updates: Partial<LandUse>) => void;
  removeLandUse: (id: string) => void;
  setStormEvent: (event: StormEvent) => void;
  calculateResults: () => void;
  resetProject: () => void;
}

const getInitialState = (): ProjectData => ({
  projectName: 'New StormFlow Project',
  projectLocation: '',
  engineer: '',
  date: new Date().toISOString().split('T')[0],
  landUses: [],
  stormEvent: getDefaultStormEvent(),
});

export const useProjectStore = create<ProjectStore>((set, get) => ({
  ...getInitialState(),

  setProjectInfo: (name, location, engineer) => {
    set({ projectName: name, projectLocation: location, engineer });
  },

  setDrainageArea: (area) => {
    set({ drainageArea: area });
    // Automatically recalculate when drainage area changes
    setTimeout(() => get().calculateResults(), 0);
  },

  setSoilType: (soil) => {
    set({ soilType: soil });
    // Automatically recalculate when soil type changes
    setTimeout(() => get().calculateResults(), 0);
  },

  addLandUse: (landUse) => {
    set((state) => ({
      landUses: [...state.landUses, landUse],
    }));
    // Automatically recalculate when land uses change
    setTimeout(() => get().calculateResults(), 0);
  },

  updateLandUse: (id, updates) => {
    set((state) => ({
      landUses: state.landUses.map((lu) =>
        lu.id === id ? { ...lu, ...updates } : lu
      ),
    }));
    // Automatically recalculate when land uses change
    setTimeout(() => get().calculateResults(), 0);
  },

  removeLandUse: (id) => {
    set((state) => ({
      landUses: state.landUses.filter((lu) => lu.id !== id),
    }));
    // Automatically recalculate when land uses change
    setTimeout(() => get().calculateResults(), 0);
  },

  setStormEvent: (event) => {
    set({ stormEvent: event });
    // Automatically recalculate when storm event changes
    setTimeout(() => get().calculateResults(), 0);
  },

  calculateResults: () => {
    const state = get();

    // Need drainage area and at least one land use to calculate
    if (!state.drainageArea || state.landUses.length === 0) {
      set({ results: undefined });
      return;
    }

    // Validate that land use percentages add up to 100% (or close to it)
    const totalPercentage = state.landUses.reduce((sum, lu) => sum + lu.percentage, 0);
    if (totalPercentage < 95 || totalPercentage > 105) {
      console.warn('Land use percentages should sum to 100%');
    }

    // Convert area from square feet to acres
    const areaAcres = state.drainageArea.area / 43560;

    // Estimate flow parameters if not provided
    const { flowLength, slope } = estimateFlowParameters(areaAcres);

    // Calculate TR-55 results
    const results: TR55Results = calculateTR55(
      areaAcres,
      state.landUses,
      state.stormEvent.rainfall,
      flowLength,
      slope
    );

    set({ results });
  },

  resetProject: () => {
    set(getInitialState());
  },
}));
