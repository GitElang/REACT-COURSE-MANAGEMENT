// src/components/modules/PathGrid.jsx
import { ModuleCard } from './ModuleCard'; // BARIS INI YANG KURANG

export const PathGrid = ({ modules }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {modules.map((module) => (
        <ModuleCard key={module.id} module={module} />
      ))}
    </div>
  );
};