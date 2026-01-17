// Core types for StormFlow application

export interface DrainageArea {
  id: string;
  geometry: GeoJSON.Polygon;
  area: number; // square feet
  centroid: [number, number]; // [lng, lat]
}

export interface LandUse {
  id: string;
  type: string;
  description: string;
  percentage: number;
  curveNumber: number;
}

export interface SoilType {
  code: string;
  name: string;
  hydrologicGroup: 'A' | 'B' | 'C' | 'D';
  description: string;
  infiltrationRate: number; // inches per hour
}

export interface StormEvent {
  id: string;
  name: string;
  returnPeriod: number; // years (2, 5, 10, 25, 50, 100)
  rainfall: number; // inches
  duration: number; // hours
}

export interface FlowData {
  time: number; // minutes
  flow: number; // cfs
}

export interface HydrographData {
  timeToConcentration: number; // minutes
  peakFlow: number; // cfs
  timeOfPeak: number; // minutes
  flowData: FlowData[];
  volume: number; // cubic feet
}

export interface TR55Results {
  compositeCN: number;
  timeOfConcentration: number; // minutes
  runoff: number; // inches
  peakFlow: number; // cfs
  hydrograph: HydrographData;
}

export interface ProjectData {
  projectName: string;
  projectLocation: string;
  engineer: string;
  date: string;
  drainageArea?: DrainageArea;
  soilType?: SoilType;
  landUses: LandUse[];
  stormEvent: StormEvent;
  results?: TR55Results;
}

export interface TerrainData {
  elevation: number[][];
  bounds: [[number, number], [number, number]]; // [[west, south], [east, north]]
}

// Curve Number lookup table
export interface CNLookup {
  landUseType: string;
  soilGroupA: number;
  soilGroupB: number;
  soilGroupC: number;
  soilGroupD: number;
}
