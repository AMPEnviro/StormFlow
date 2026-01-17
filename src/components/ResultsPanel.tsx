import { useProjectStore } from '../stores/projectStore';

const ResultsPanel = () => {
  const results = useProjectStore((state) => state.results);
  const drainageArea = useProjectStore((state) => state.drainageArea);
  const stormEvent = useProjectStore((state) => state.stormEvent);

  if (!results) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-800">
          TR-55 Results
        </h3>
        <div className="text-gray-400 text-center py-8">
          Configure inputs to see results
        </div>
      </div>
    );
  }

  const areaAcres = drainageArea ? (drainageArea.area / 43560).toFixed(2) : '0';

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        TR-55 Analysis Results
      </h3>

      {/* Drainage Area Info */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">
          Drainage Area
        </h4>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-50 p-3 rounded">
            <div className="text-xs text-gray-600">Area</div>
            <div className="text-base font-semibold text-gray-900">
              {areaAcres} acres
            </div>
          </div>
          {drainageArea && (
            <div className="bg-gray-50 p-3 rounded">
              <div className="text-xs text-gray-600">Coordinates</div>
              <div className="text-xs font-mono text-gray-900">
                {drainageArea.centroid[1].toFixed(5)}, {drainageArea.centroid[0].toFixed(5)}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Storm Event */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">
          Storm Event
        </h4>
        <div className="bg-blue-50 p-3 rounded border border-blue-200">
          <div className="font-medium text-blue-900">{stormEvent.name}</div>
          <div className="text-sm text-blue-700 mt-1">
            Rainfall: {stormEvent.rainfall} inches over {stormEvent.duration} hours
          </div>
        </div>
      </div>

      {/* Runoff Calculations */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">
          Runoff Calculations
        </h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="text-sm text-gray-700">Composite CN</span>
            <span className="font-semibold text-gray-900">
              {results.compositeCN.toFixed(1)}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="text-sm text-gray-700">Runoff Depth</span>
            <span className="font-semibold text-gray-900">
              {results.runoff.toFixed(2)} inches
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="text-sm text-gray-700">Runoff Volume</span>
            <span className="font-semibold text-gray-900">
              {results.hydrograph.volume.toFixed(0)} ft³
            </span>
          </div>
        </div>
      </div>

      {/* Time Parameters */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">
          Time Parameters
        </h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="text-sm text-gray-700">Time of Concentration</span>
            <span className="font-semibold text-gray-900">
              {results.timeOfConcentration.toFixed(1)} min
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="text-sm text-gray-700">Time to Peak</span>
            <span className="font-semibold text-gray-900">
              {results.hydrograph.timeOfPeak.toFixed(1)} min
            </span>
          </div>
        </div>
      </div>

      {/* Peak Flow */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 rounded-lg text-white">
        <div className="text-sm opacity-90 mb-1">Peak Discharge</div>
        <div className="text-3xl font-bold">
          {results.peakFlow.toFixed(2)} cfs
        </div>
      </div>

      {/* Note */}
      <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
        <strong>Note:</strong> These calculations use NRCS TR-55 methodology.
        Results should be verified by a licensed professional engineer.
      </div>
    </div>
  );
};

export default ResultsPanel;
