import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
// @ts-ignore - No types available for mapbox-gl-draw
import MapboxDraw from '@mapbox/mapbox-gl-draw';
import * as turf from '@turf/turf';
import { useProjectStore } from '../stores/projectStore';
import type { DrainageArea } from '../types';

// Get Mapbox token from environment variables
const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || 'YOUR_MAPBOX_TOKEN_HERE';

const MapView = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const draw = useRef<MapboxDraw | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const setDrainageArea = useProjectStore((state) => state.setDrainageArea);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Initialize map
    mapboxgl.accessToken = MAPBOX_TOKEN;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',
      center: [-98.5795, 39.8283], // Center of US
      zoom: 4,
      projection: 'mercator',
    });

    // Initialize drawing controls
    draw.current = new MapboxDraw({
      displayControlsDefault: false,
      controls: {
        polygon: true,
        trash: true,
      },
      defaultMode: 'simple_select',
    });

    map.current.addControl(draw.current, 'top-left');
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
    map.current.addControl(new mapboxgl.GeolocateControl({
      positionOptions: {
        enableHighAccuracy: true
      },
      trackUserLocation: true
    }), 'top-right');

    // Handle drawing events
    const handleDrawCreate = () => {
      const data = draw.current?.getAll();
      if (data && data.features.length > 0) {
        const feature = data.features[data.features.length - 1];
        if (feature.geometry.type === 'Polygon') {
          processDrainageArea(feature);
        }
      }
    };

    const handleDrawUpdate = (e: any) => {
      const data = draw.current?.getAll();
      if (data && data.features.length > 0) {
        const feature = e.features[0];
        if (feature.geometry.type === 'Polygon') {
          processDrainageArea(feature);
        }
      }
    };

    const handleDrawDelete = () => {
      // Clear drainage area when deleted
      // setDrainageArea will be called with undefined
    };

    map.current.on('draw.create', handleDrawCreate);
    map.current.on('draw.update', handleDrawUpdate);
    map.current.on('draw.delete', handleDrawDelete);

    map.current.on('load', () => {
      setMapLoaded(true);
    });

    // Cleanup
    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  const processDrainageArea = (feature: any) => {
    try {
      // Calculate area in square feet
      const areaMeters = turf.area(feature);
      const areaFeet = areaMeters * 10.7639; // Convert to square feet

      // Calculate centroid
      const centroid = turf.centroid(feature);
      const [lng, lat] = centroid.geometry.coordinates;

      const drainageArea: DrainageArea = {
        id: feature.id || 'drainage-area-1',
        geometry: feature.geometry,
        area: areaFeet,
        centroid: [lng, lat],
      };

      setDrainageArea(drainageArea);
    } catch (error) {
      console.error('Error processing drainage area:', error);
    }
  };

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="w-full h-full" />

      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-75">
          <div className="text-white text-lg">Loading map...</div>
        </div>
      )}

      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded-lg shadow-lg z-10">
        <p className="text-sm font-medium text-gray-700">
          Draw a polygon to define your drainage area
        </p>
      </div>
    </div>
  );
};

export default MapView;
