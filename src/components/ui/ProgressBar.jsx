// src/components/ui/ProgressBar.jsx
export const ProgressBar = ({ modules }) => {
  const completed = modules.filter(m => m.status === 'completed').length;
  const percentage = Math.round((completed / modules.length) * 100);

  return (
    <div className="max-w-6xl mx-auto mb-10">
      <div className="flex justify-between text-sm text-neutral-400 mb-2">
        <span>Progress Belajar</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-2 bg-neutral-900 rounded-full overflow-hidden">
        <div 
          className="h-full bg-blue-500 transition-all duration-500" 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};