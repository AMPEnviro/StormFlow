import { useProjectStore } from '../stores/projectStore';
import { STANDARD_STORM_EVENTS } from '../data/stormEvents';

const StormEventSelector = () => {
  const stormEvent = useProjectStore((state) => state.stormEvent);
  const setStormEvent = useProjectStore((state) => state.setStormEvent);

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">
        Design Storm Event
      </h3>

      <div className="space-y-2">
        {STANDARD_STORM_EVENTS.map((event) => (
          <label
            key={event.id}
            className={`flex items-center justify-between p-3 border-2 rounded-lg cursor-pointer transition-all ${
              stormEvent.id === event.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <input
                type="radio"
                name="storm-event"
                checked={stormEvent.id === event.id}
                onChange={() => setStormEvent(event)}
                className="mr-3"
              />
              <div>
                <div className="font-medium text-gray-900">{event.name}</div>
                <div className="text-sm text-gray-600">
                  {event.rainfall} inches / {event.duration} hours
                </div>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              {event.returnPeriod}-yr
            </div>
          </label>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-800">
        <strong>Note:</strong> Rainfall values are approximate. Use local precipitation
        data (NOAA Atlas 14) for accurate analysis.
      </div>
    </div>
  );
};

export default StormEventSelector;
