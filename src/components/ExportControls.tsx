import { useProjectStore } from '../stores/projectStore';
import { exportToJSON, exportHydrographToCSV, exportToPDF } from '../utils/exportUtils';

const ExportControls = () => {
  const projectData = useProjectStore((state) => ({
    projectName: state.projectName,
    projectLocation: state.projectLocation,
    engineer: state.engineer,
    date: state.date,
    drainageArea: state.drainageArea,
    soilType: state.soilType,
    landUses: state.landUses,
    stormEvent: state.stormEvent,
    results: state.results,
  }));

  const hasResults = !!projectData.results;

  const handleExportJSON = () => {
    exportToJSON(projectData);
  };

  const handleExportCSV = () => {
    if (projectData.results) {
      exportHydrographToCSV(projectData.results, projectData.projectName);
    }
  };

  const handleExportPDF = () => {
    exportToPDF(projectData);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">
        Export Results
      </h3>

      <div className="space-y-2">
        <button
          onClick={handleExportPDF}
          disabled={!hasResults}
          className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          Export Report (PDF)
        </button>

        <button
          onClick={handleExportCSV}
          disabled={!hasResults}
          className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export Hydrograph (CSV)
        </button>

        <button
          onClick={handleExportJSON}
          className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
          Save Project (JSON)
        </button>
      </div>

      {!hasResults && (
        <p className="text-xs text-gray-500 mt-3 text-center">
          Complete the analysis to enable exports
        </p>
      )}
    </div>
  );
};

export default ExportControls;
