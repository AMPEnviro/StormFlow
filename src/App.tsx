import { useState } from 'react';
import ProjectHeader from './components/ProjectHeader';
import MapView from './components/MapView';
import SoilSelector from './components/SoilSelector';
import LandUseInput from './components/LandUseInput';
import StormEventSelector from './components/StormEventSelector';
import ResultsPanel from './components/ResultsPanel';
import HydrographChart from './components/HydrographChart';
import TerrainViewer from './components/TerrainViewer';
import ExportControls from './components/ExportControls';

function App() {
  const [activeView, setActiveView] = useState<'map' | 'terrain'>('map');

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <ProjectHeader />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Inputs */}
        <div className="w-80 bg-gray-50 border-r border-gray-200 overflow-y-auto">
          <div className="p-4 space-y-4">
            <StormEventSelector />
            <SoilSelector />
            <LandUseInput />
            <ExportControls />
          </div>
        </div>

        {/* Center - Map/3D View */}
        <div className="flex-1 flex flex-col">
          {/* View Toggle */}
          <div className="bg-white border-b border-gray-200 px-4 py-2 flex gap-2">
            <button
              onClick={() => setActiveView('map')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeView === 'map'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Map View
            </button>
            <button
              onClick={() => setActiveView('terrain')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeView === 'terrain'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              3D Terrain
            </button>
          </div>

          {/* Active View */}
          <div className="flex-1 relative">
            {activeView === 'map' ? <MapView /> : <TerrainViewer />}
          </div>
        </div>

        {/* Right Sidebar - Results */}
        <div className="w-96 bg-gray-50 border-l border-gray-200 overflow-y-auto">
          <div className="p-4 space-y-4">
            <ResultsPanel />
            <HydrographChart />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-800 text-gray-300 text-center py-2 text-sm">
        <p>
          StormFlow - TR-55 Stormwater Calculator |{' '}
          <span className="text-gray-400">
            For professional engineering use only
          </span>
        </p>
      </div>
    </div>
  );
}

export default App;
