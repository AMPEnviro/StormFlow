import { useProjectStore } from '../stores/projectStore';
import { SOIL_TYPES } from '../data/soilData';

const SoilSelector = () => {
  const soilType = useProjectStore((state) => state.soilType);
  const setSoilType = useProjectStore((state) => state.setSoilType);

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">
        Hydrologic Soil Group
      </h3>

      <div className="space-y-2">
        {SOIL_TYPES.map((soil) => (
          <label
            key={soil.code}
            className={`flex items-start p-3 border-2 rounded-lg cursor-pointer transition-all ${
              soilType?.code === soil.code
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <input
              type="radio"
              name="soil-type"
              checked={soilType?.code === soil.code}
              onChange={() => setSoilType(soil)}
              className="mt-1 mr-3"
            />
            <div className="flex-1">
              <div className="font-medium text-gray-900">
                Group {soil.code}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                {soil.description}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Infiltration rate: {soil.infiltrationRate} in/hr
              </div>
            </div>
          </label>
        ))}
      </div>

      {soilType && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-800">
            <span className="font-medium">Selected:</span> {soilType.name}
          </p>
        </div>
      )}
    </div>
  );
};

export default SoilSelector;
