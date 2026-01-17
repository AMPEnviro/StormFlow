import type { CNLookup } from '../types';

/**
 * NRCS Curve Number lookup table
 * Based on TR-55 Urban Hydrology for Small Watersheds
 * Antecedent Moisture Condition II (AMC II)
 */

export const CURVE_NUMBERS: CNLookup[] = [
  // Fully developed urban areas
  {
    landUseType: 'Open space (lawns, parks, etc.)',
    soilGroupA: 39,
    soilGroupB: 61,
    soilGroupC: 74,
    soilGroupD: 80,
  },
  {
    landUseType: 'Open space (good condition)',
    soilGroupA: 39,
    soilGroupB: 61,
    soilGroupC: 74,
    soilGroupD: 80,
  },
  {
    landUseType: 'Open space (fair condition)',
    soilGroupA: 49,
    soilGroupB: 69,
    soilGroupC: 79,
    soilGroupD: 84,
  },
  {
    landUseType: 'Open space (poor condition)',
    soilGroupA: 68,
    soilGroupB: 79,
    soilGroupC: 86,
    soilGroupD: 89,
  },
  {
    landUseType: 'Impervious areas (paved parking, roofs, driveways)',
    soilGroupA: 98,
    soilGroupB: 98,
    soilGroupC: 98,
    soilGroupD: 98,
  },
  {
    landUseType: 'Streets and roads (paved with curbs and storm sewers)',
    soilGroupA: 98,
    soilGroupB: 98,
    soilGroupC: 98,
    soilGroupD: 98,
  },
  {
    landUseType: 'Streets and roads (paved with open ditches)',
    soilGroupA: 83,
    soilGroupB: 89,
    soilGroupC: 92,
    soilGroupD: 93,
  },
  {
    landUseType: 'Streets and roads (gravel)',
    soilGroupA: 76,
    soilGroupB: 85,
    soilGroupC: 89,
    soilGroupD: 91,
  },
  {
    landUseType: 'Streets and roads (dirt)',
    soilGroupA: 72,
    soilGroupB: 82,
    soilGroupC: 87,
    soilGroupD: 89,
  },

  // Urban districts (commercial and business)
  {
    landUseType: 'Commercial and business (85% imp)',
    soilGroupA: 89,
    soilGroupB: 92,
    soilGroupC: 94,
    soilGroupD: 95,
  },
  {
    landUseType: 'Industrial (72% imp)',
    soilGroupA: 81,
    soilGroupB: 88,
    soilGroupC: 91,
    soilGroupD: 93,
  },

  // Residential districts by average lot size
  {
    landUseType: 'Residential (1/8 acre or less, 65% imp)',
    soilGroupA: 77,
    soilGroupB: 85,
    soilGroupC: 90,
    soilGroupD: 92,
  },
  {
    landUseType: 'Residential (1/4 acre, 38% imp)',
    soilGroupA: 61,
    soilGroupB: 75,
    soilGroupC: 83,
    soilGroupD: 87,
  },
  {
    landUseType: 'Residential (1/3 acre, 30% imp)',
    soilGroupA: 57,
    soilGroupB: 72,
    soilGroupC: 81,
    soilGroupD: 86,
  },
  {
    landUseType: 'Residential (1/2 acre, 25% imp)',
    soilGroupA: 54,
    soilGroupB: 70,
    soilGroupC: 80,
    soilGroupD: 85,
  },
  {
    landUseType: 'Residential (1 acre, 20% imp)',
    soilGroupA: 51,
    soilGroupB: 68,
    soilGroupC: 79,
    soilGroupD: 84,
  },
  {
    landUseType: 'Residential (2 acres, 12% imp)',
    soilGroupA: 46,
    soilGroupB: 65,
    soilGroupC: 77,
    soilGroupD: 82,
  },

  // Developing urban areas
  {
    landUseType: 'Newly graded areas (pervious areas only)',
    soilGroupA: 77,
    soilGroupB: 86,
    soilGroupC: 91,
    soilGroupD: 94,
  },

  // Agricultural lands
  {
    landUseType: 'Pasture, grassland, or range (good condition)',
    soilGroupA: 39,
    soilGroupB: 61,
    soilGroupC: 74,
    soilGroupD: 80,
  },
  {
    landUseType: 'Pasture, grassland, or range (fair condition)',
    soilGroupA: 49,
    soilGroupB: 69,
    soilGroupC: 79,
    soilGroupD: 84,
  },
  {
    landUseType: 'Pasture, grassland, or range (poor condition)',
    soilGroupA: 68,
    soilGroupB: 79,
    soilGroupC: 86,
    soilGroupD: 89,
  },
  {
    landUseType: 'Meadow (good condition)',
    soilGroupA: 30,
    soilGroupB: 58,
    soilGroupC: 71,
    soilGroupD: 78,
  },
  {
    landUseType: 'Brush (good condition)',
    soilGroupA: 30,
    soilGroupB: 48,
    soilGroupC: 65,
    soilGroupD: 73,
  },
  {
    landUseType: 'Woods (good condition)',
    soilGroupA: 30,
    soilGroupB: 55,
    soilGroupC: 70,
    soilGroupD: 77,
  },
  {
    landUseType: 'Woods (fair condition)',
    soilGroupA: 35,
    soilGroupB: 56,
    soilGroupC: 75,
    soilGroupD: 82,
  },
  {
    landUseType: 'Woods (poor condition)',
    soilGroupA: 45,
    soilGroupB: 66,
    soilGroupC: 77,
    soilGroupD: 83,
  },
  {
    landUseType: 'Farmsteads',
    soilGroupA: 59,
    soilGroupB: 74,
    soilGroupC: 82,
    soilGroupD: 86,
  },
];

/**
 * Get curve number for a specific land use and soil type
 */
export function getCurveNumber(landUseType: string, soilGroup: 'A' | 'B' | 'C' | 'D'): number {
  const lookup = CURVE_NUMBERS.find(cn => cn.landUseType === landUseType);

  if (!lookup) return 70; // Default CN

  switch (soilGroup) {
    case 'A': return lookup.soilGroupA;
    case 'B': return lookup.soilGroupB;
    case 'C': return lookup.soilGroupC;
    case 'D': return lookup.soilGroupD;
    default: return 70;
  }
}

/**
 * Get all available land use types
 */
export function getLandUseTypes(): string[] {
  return CURVE_NUMBERS.map(cn => cn.landUseType);
}
