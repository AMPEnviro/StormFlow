import type { LandUse, HydrographData, FlowData, TR55Results } from '../types';

/**
 * TR-55 Stormwater Calculator
 * Implements NRCS TR-55 Urban Hydrology for Small Watersheds methodology
 */

/**
 * Calculate composite Curve Number using weighted average
 */
export function calculateCompositeCN(landUses: LandUse[]): number {
  if (landUses.length === 0) return 0;

  const totalPercentage = landUses.reduce((sum, lu) => sum + lu.percentage, 0);
  if (totalPercentage === 0) return 0;

  const weightedSum = landUses.reduce((sum, lu) => {
    return sum + (lu.curveNumber * lu.percentage);
  }, 0);

  return weightedSum / totalPercentage;
}

/**
 * Calculate runoff depth using TR-55 equation
 * Q = (P - 0.2S)^2 / (P + 0.8S)
 * where S = (1000/CN) - 10
 */
export function calculateRunoff(rainfall: number, cn: number): number {
  if (cn <= 0 || cn > 100) return 0;

  const S = (1000 / cn) - 10; // potential maximum retention after runoff begins
  const Ia = 0.2 * S; // initial abstraction

  if (rainfall <= Ia) return 0;

  const numerator = Math.pow(rainfall - Ia, 2);
  const denominator = rainfall + 0.8 * S;

  return numerator / denominator;
}

/**
 * Calculate Time of Concentration using Kirpich equation
 * Tc = 0.0078 * L^0.77 * S^-0.385
 * where L is flow length in feet, S is slope in ft/ft
 */
export function calculateTimeOfConcentration(
  flowLength: number, // feet
  slope: number // ft/ft
): number {
  if (flowLength <= 0 || slope <= 0) return 5; // minimum 5 minutes

  // Ensure slope is not too small to avoid numerical issues
  const adjustedSlope = Math.max(slope, 0.001);

  const tc = 0.0078 * Math.pow(flowLength, 0.77) * Math.pow(adjustedSlope, -0.385);

  // Typical range is 5 minutes to 24 hours
  return Math.max(5, Math.min(tc, 1440));
}

/**
 * Calculate peak flow using TR-55 Graphical Peak Discharge Method
 * qp = qu * A * Q * Fp
 * Simplified implementation using approximate formulas
 */
export function calculatePeakFlow(
  area: number, // acres
  tc: number, // minutes
  runoff: number // inches
): number {
  if (area <= 0 || tc <= 0 || runoff <= 0) return 0;

  // Unit peak discharge (qu) approximation
  // This varies with Tc and rainfall distribution (Type II assumed)
  const qu = 484 / tc; // csm/inch (approximate for Type II storm)

  // Pond and swamp adjustment factor (assuming no ponds/swamps)
  const Fp = 1.0;

  // Peak discharge
  const qp = qu * area * runoff * Fp;

  return qp;
}

/**
 * Generate dimensionless unit hydrograph coordinates
 * Based on NRCS dimensionless unit hydrograph
 */
function getDimensionlessUnitHydrograph(): Array<[number, number]> {
  // [t/Tp, q/qp] pairs
  return [
    [0.0, 0.000],
    [0.1, 0.030],
    [0.2, 0.100],
    [0.3, 0.190],
    [0.4, 0.310],
    [0.5, 0.470],
    [0.6, 0.660],
    [0.7, 0.820],
    [0.8, 0.930],
    [0.9, 0.990],
    [1.0, 1.000],
    [1.1, 0.990],
    [1.2, 0.930],
    [1.3, 0.860],
    [1.4, 0.780],
    [1.5, 0.680],
    [1.6, 0.560],
    [1.7, 0.460],
    [1.8, 0.390],
    [1.9, 0.330],
    [2.0, 0.280],
    [2.2, 0.207],
    [2.4, 0.147],
    [2.6, 0.107],
    [2.8, 0.077],
    [3.0, 0.055],
    [3.5, 0.025],
    [4.0, 0.011],
    [4.5, 0.005],
    [5.0, 0.000],
  ];
}

/**
 * Generate hydrograph using NRCS dimensionless unit hydrograph
 */
export function generateHydrograph(
  peakFlow: number,
  tc: number, // minutes
  runoff: number, // inches
  area: number // acres
): HydrographData {
  const dimensionlessHydrograph = getDimensionlessUnitHydrograph();

  // Time to peak (Tp) is approximately 0.67 * Tc for Type II storm
  const Tp = 0.67 * tc;

  // Generate flow data points
  const flowData: FlowData[] = dimensionlessHydrograph.map(([tRatio, qRatio]) => {
    const time = tRatio * Tp;
    const flow = qRatio * peakFlow;
    return { time, flow };
  });

  // Calculate volume (cubic feet)
  // Volume = runoff depth * area
  const volume = runoff / 12 * area * 43560; // convert to cubic feet

  return {
    timeToConcentration: tc,
    peakFlow,
    timeOfPeak: Tp,
    flowData,
    volume,
  };
}

/**
 * Main TR-55 calculation function
 */
export function calculateTR55(
  area: number, // acres
  landUses: LandUse[],
  rainfall: number, // inches
  flowLength: number, // feet
  slope: number // percent
): TR55Results {
  // Calculate composite CN
  const compositeCN = calculateCompositeCN(landUses);

  // Calculate time of concentration
  const tc = calculateTimeOfConcentration(flowLength, slope / 100);

  // Calculate runoff
  const runoff = calculateRunoff(rainfall, compositeCN);

  // Calculate peak flow
  const peakFlow = calculatePeakFlow(area, tc, runoff);

  // Generate hydrograph
  const hydrograph = generateHydrograph(peakFlow, tc, runoff, area);

  return {
    compositeCN,
    timeOfConcentration: tc,
    runoff,
    peakFlow,
    hydrograph,
  };
}

/**
 * Estimate flow length and slope from drainage area geometry
 * This is a simplified estimation
 */
export function estimateFlowParameters(area: number): { flowLength: number; slope: number } {
  // Rough estimation: assume roughly circular watershed
  const radius = Math.sqrt(area * 43560 / Math.PI); // feet
  const flowLength = radius * 1.5; // approximate flow length

  // Assume moderate slope if not specified (2-5%)
  const slope = 3.0;

  return { flowLength, slope };
}
