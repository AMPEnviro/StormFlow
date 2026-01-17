import { useState } from 'react';
import { useProjectStore } from '../stores/projectStore';
import type { LandUse } from '../types';
import { getLandUseTypes, getCurveNumber } from '../data/curveNumberData';

const LandUseInput = () => {
  const landUses = useProjectStore((state) => state.landUses);
  const soilType = useProjectStore((state) => state.soilType);
  const addLandUse = useProjectStore((state) => state.addLandUse);
  const updateLandUse = useProjectStore((state) => state.updateLandUse);
  const removeLandUse = useProjectStore((state) => state.removeLandUse);

  const [selectedType, setSelectedType] = useState('');
  const [percentage, setPercentage] = useState('');

  const landUseTypes = getLandUseTypes();
  const totalPercentage = landUses.reduce((sum, lu) => sum + lu.percentage, 0);

  const handleAdd = () => {
    if (!selectedType || !percentage || !soilType) return;

    const percentValue = parseFloat(percentage);
    if (isNaN(percentValue) || percentValue <= 0 || percentValue > 100) {
      alert('Please enter a valid percentage between 0 and 100');
      return;
    }

    if (totalPercentage + percentValue > 100) {
      alert(`Cannot add ${percentValue}%. Total would exceed 100% (current: ${totalPercentage.toFixed(1)}%)`);
      return;
    }

    const cn = getCurveNumber(selectedType, soilType.hydrologicGroup);

    const newLandUse: LandUse = {
      id: `lu-${Date.now()}`,
      type: selectedType,
      description: selectedType,
      percentage: percentValue,
      curveNumber: cn,
    };

    addLandUse(newLandUse);
    setSelectedType('');
    setPercentage('');
  };

  const handlePercentageChange = (id: string, value: string) => {
    const percentValue = parseFloat(value);
    if (!isNaN(percentValue) && percentValue >= 0 && percentValue <= 100) {
      updateLandUse(id, { percentage: percentValue });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">
        Land Use Distribution
      </h3>

      {!soilType && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            Please select a soil type first to add land uses.
          </p>
        </div>
      )}

      {/* Add new land use */}
      <div className="mb-4 p-3 bg-gray-50 rounded-lg">
        <div className="space-y-2">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            disabled={!soilType}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">Select land use type...</option>
            {landUseTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <input
              type="number"
              value={percentage}
              onChange={(e) => setPercentage(e.target.value)}
              placeholder="Percentage"
              min="0"
              max="100"
              step="0.1"
              disabled={!soilType}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
            <button
              onClick={handleAdd}
              disabled={!soilType || !selectedType || !percentage}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Land use list */}
      <div className="space-y-2 mb-3">
        {landUses.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">
            No land uses added yet
          </p>
        ) : (
          landUses.map((lu) => (
            <div
              key={lu.id}
              className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200"
            >
              <div className="flex-1">
                <div className="font-medium text-sm text-gray-900">
                  {lu.type}
                </div>
                <div className="text-xs text-gray-500">CN = {lu.curveNumber}</div>
              </div>
              <input
                type="number"
                value={lu.percentage}
                onChange={(e) => handlePercentageChange(lu.id, e.target.value)}
                className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                max="100"
                step="0.1"
              />
              <span className="text-sm text-gray-600">%</span>
              <button
                onClick={() => removeLandUse(lu.id)}
                className="px-2 py-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                title="Remove"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      {/* Total percentage indicator */}
      <div className={`p-3 rounded-lg border-2 ${
        Math.abs(totalPercentage - 100) < 1
          ? 'bg-green-50 border-green-500'
          : totalPercentage > 100
          ? 'bg-red-50 border-red-500'
          : 'bg-yellow-50 border-yellow-500'
      }`}>
        <div className="flex justify-between items-center">
          <span className="font-medium text-sm">Total:</span>
          <span className={`font-bold ${
            Math.abs(totalPercentage - 100) < 1
              ? 'text-green-700'
              : totalPercentage > 100
              ? 'text-red-700'
              : 'text-yellow-700'
          }`}>
            {totalPercentage.toFixed(1)}%
          </span>
        </div>
        {Math.abs(totalPercentage - 100) >= 1 && (
          <p className="text-xs mt-1 text-gray-600">
            {totalPercentage > 100
              ? 'Total exceeds 100%'
              : `${(100 - totalPercentage).toFixed(1)}% remaining`}
          </p>
        )}
      </div>
    </div>
  );
};

export default LandUseInput;
