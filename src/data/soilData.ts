import type { SoilType } from '../types';

/**
 * NRCS Hydrologic Soil Groups
 * Group A: Low runoff potential, high infiltration rates
 * Group B: Moderate infiltration rates
 * Group C: Slow infiltration rates
 * Group D: High runoff potential, very slow infiltration rates
 */

export const SOIL_TYPES: SoilType[] = [
  {
    code: 'A',
    name: 'Group A - Sand, loamy sand, or sandy loam',
    hydrologicGroup: 'A',
    description: 'Low runoff potential. Soils with high infiltration rates even when thoroughly wetted.',
    infiltrationRate: 0.45,
  },
  {
    code: 'B',
    name: 'Group B - Silt loam or loam',
    hydrologicGroup: 'B',
    description: 'Moderate infiltration rates when thoroughly wetted.',
    infiltrationRate: 0.30,
  },
  {
    code: 'C',
    name: 'Group C - Sandy clay loam',
    hydrologicGroup: 'C',
    description: 'Slow infiltration rates when thoroughly wetted.',
    infiltrationRate: 0.15,
  },
  {
    code: 'D',
    name: 'Group D - Clay loam, silty clay loam, sandy clay, silty clay, or clay',
    hydrologicGroup: 'D',
    description: 'High runoff potential. Very slow infiltration rates.',
    infiltrationRate: 0.05,
  },
];

export function getSoilByCode(code: string): SoilType | undefined {
  return SOIL_TYPES.find(soil => soil.code === code);
}
