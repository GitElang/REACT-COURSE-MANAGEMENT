// src/components/modules/ModuleCard.jsx
import { Link } from 'react-router-dom';

export const ModuleCard = ({ module }) => {
  return (
    <Link to={`/module/${module.id}`} className="group relative">
      {/* Glow Effect behind the card */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-50 transition duration-500"></div>
      
      <div className="relative p-6 bg-[#0f1535]/80 backdrop-blur-md border border-white/10 rounded-3xl h-full">
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400">
            {/* Icon placeholder */}
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z"/><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">{module.category}</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-2">{module.title}</h3>
        <div className="w-full bg-white/10 h-1.5 rounded-full mt-4">
          <div className="bg-blue-500 h-full rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" style={{width: '45%'}}></div>
        </div>
      </div>
    </Link>
  );
};