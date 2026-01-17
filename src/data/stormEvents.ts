import type { StormEvent } from '../types';

/**
 * Standard storm events with typical rainfall depths
 * These are approximate values - actual values vary by location
 * Users should adjust based on local rainfall data (e.g., NOAA Atlas 14)
 */

export const STANDARD_STORM_EVENTS: StormEvent[] = [
  {
    id: '2yr-24hr',
    name: '2-Year, 24-Hour',
    returnPeriod: 2,
    rainfall: 3.0,
    duration: 24,
  },
  {
    id: '5yr-24hr',
    name: '5-Year, 24-Hour',
    returnPeriod: 5,
    rainfall: 3.8,
    duration: 24,
  },
  {
    id: '10yr-24hr',
    name: '10-Year, 24-Hour',
    returnPeriod: 10,
    rainfall: 4.5,
    duration: 24,
  },
  {
    id: '25yr-24hr',
    name: '25-Year, 24-Hour',
    returnPeriod: 25,
    rainfall: 5.5,
    duration: 24,
  },
  {
    id: '50yr-24hr',
    name: '50-Year, 24-Hour',
    returnPeriod: 50,
    rainfall: 6.5,
    duration: 24,
  },
  {
    id: '100yr-24hr',
    name: '100-Year, 24-Hour',
    returnPeriod: 100,
    rainfall: 7.5,
    duration: 24,
  },
];

export function getStormEventById(id: string): StormEvent | undefined {
  return STANDARD_STORM_EVENTS.find(event => event.id === id);
}

export function getDefaultStormEvent(): StormEvent {
  return STANDARD_STORM_EVENTS[2]; // 10-year, 24-hour
}
