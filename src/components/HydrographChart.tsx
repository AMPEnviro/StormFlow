import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useProjectStore } from '../stores/projectStore';

const HydrographChart = () => {
  const results = useProjectStore((state) => state.results);

  if (!results) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-800">Hydrograph</h3>
        <div className="flex items-center justify-center h-64 text-gray-400">
          <p>Draw a drainage area and add land uses to generate hydrograph</p>
        </div>
      </div>
    );
  }

  const chartData = results.hydrograph.flowData.map((data) => ({
    time: parseFloat(data.time.toFixed(2)),
    flow: parseFloat(data.flow.toFixed(2)),
  }));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        Runoff Hydrograph
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="time"
            label={{ value: 'Time (minutes)', position: 'insideBottom', offset: -5 }}
          />
          <YAxis
            label={{ value: 'Flow (cfs)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip
            formatter={(value: number | undefined) => value !== undefined ? [`${value.toFixed(2)} cfs`, 'Flow'] : ['N/A', 'Flow']}
            labelFormatter={(label) => `Time: ${label} min`}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="flow"
            stroke="#3B82F6"
            strokeWidth={2}
            dot={false}
            name="Discharge"
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="text-xs text-gray-600 mb-1">Peak Flow</div>
          <div className="text-lg font-bold text-blue-700">
            {results.peakFlow.toFixed(2)} cfs
          </div>
        </div>
        <div className="bg-green-50 p-3 rounded-lg">
          <div className="text-xs text-gray-600 mb-1">Time to Peak</div>
          <div className="text-lg font-bold text-green-700">
            {results.hydrograph.timeOfPeak.toFixed(1)} min
          </div>
        </div>
        <div className="bg-purple-50 p-3 rounded-lg">
          <div className="text-xs text-gray-600 mb-1">Runoff Volume</div>
          <div className="text-lg font-bold text-purple-700">
            {(results.hydrograph.volume / 1000).toFixed(1)} K ft³
          </div>
        </div>
        <div className="bg-orange-50 p-3 rounded-lg">
          <div className="text-xs text-gray-600 mb-1">Runoff Depth</div>
          <div className="text-lg font-bold text-orange-700">
            {results.runoff.toFixed(2)} in
          </div>
        </div>
      </div>
    </div>
  );
};

export default HydrographChart;
