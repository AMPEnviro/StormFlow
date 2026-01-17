import { useState } from 'react';
import { useProjectStore } from '../stores/projectStore';

const ProjectHeader = () => {
  const projectName = useProjectStore((state) => state.projectName);
  const projectLocation = useProjectStore((state) => state.projectLocation);
  const engineer = useProjectStore((state) => state.engineer);
  const setProjectInfo = useProjectStore((state) => state.setProjectInfo);

  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(projectName);
  const [tempLocation, setTempLocation] = useState(projectLocation);
  const [tempEngineer, setTempEngineer] = useState(engineer);

  const handleSave = () => {
    setProjectInfo(tempName, tempLocation, tempEngineer);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempName(projectName);
    setTempLocation(projectLocation);
    setTempEngineer(engineer);
    setIsEditing(false);
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        {!isEditing ? (
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-1">
                {projectName}
              </h1>
              <div className="text-blue-100 text-sm space-y-1">
                {projectLocation && <div>Location: {projectLocation}</div>}
                {engineer && <div>Engineer: {engineer}</div>}
              </div>
            </div>
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
            >
              Edit Project Info
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              placeholder="Project Name"
              className="w-full px-3 py-2 bg-white bg-opacity-20 placeholder-blue-200 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={tempLocation}
                onChange={(e) => setTempLocation(e.target.value)}
                placeholder="Project Location"
                className="px-3 py-2 bg-white bg-opacity-20 placeholder-blue-200 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
              <input
                type="text"
                value={tempEngineer}
                onChange={(e) => setTempEngineer(e.target.value)}
                placeholder="Engineer Name"
                className="px-3 py-2 bg-white bg-opacity-20 placeholder-blue-200 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg transition-colors"
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectHeader;
