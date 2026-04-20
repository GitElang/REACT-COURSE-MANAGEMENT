// src/components/modules/MyPaths.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DonutChart } from '../ui/DonutChart';

export const MyPaths = ({ modules }) => {
  const navigate = useNavigate();
  const categories = ["Basic", "Logic", "Optimization", "Architecture", "Quality"];
  const [activeCategory, setActiveCategory] = useState("Basic");

  // Helper untuk mengecek apakah modul sudah selesai (baik completed atau quizCompleted)
  const isFinished = (m) => m.status === 'completed' || m.status === 'quizCompleted';

  const getProgress = (cat) => {
    const filtered = modules.filter(m => m.category === cat);
    const completed = filtered.filter(m => isFinished(m)).length;
    return filtered.length > 0 ? Math.round((completed / filtered.length) * 100) : 0;
  };

  return (
    <div className="p-6 md:p-10 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-2">Learning Mastery</h2>
        <p className="text-neutral-400">Pantau progres penguasaan skillmu di setiap kategori.</p>
      </div>

      {/* Donut Chart Summary */}
      <div className="flex gap-6 mb-12 overflow-x-auto pb-4 scrollbar-hide">
  {categories.map(cat => {
          const progress = getProgress(cat);
          const isCompleted = progress === 100;

          return (
            <div 
              key={cat} 
              className={`flex flex-col items-center bg-[#0f1535]/80 p-6 rounded-[2rem] border transition-all min-w-[150px] shadow-lg ${
                isCompleted ? 'border-green-500/30' : 'border-white/5'
              }`}
            >
              <div className="mb-2 text-center">
                {isCompleted ? (
                  <p className="text-[10px] text-green-400 font-bold uppercase">Selesai</p>
                ) : progress >= 80 ? (
                  <p className="text-[10px] text-yellow-400 font-bold uppercase animate-pulse">Hampir Sempurna!</p>
                ) : (
                  <p className="text-[10px] text-neutral-500 uppercase">Progres Terus!</p>
                )}
              </div>
              
              <DonutChart percentage={progress} />
              <span className="mt-4 font-bold text-sm tracking-wide text-white">{cat}</span>
              <span className="text-[10px] text-neutral-500 uppercase">{modules.filter(m => m.category === cat).length} Modul</span>
            </div>
          );
        })}
      </div>

      {/* Tab Filter */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-8 py-3 rounded-2xl font-bold transition-all ${
              activeCategory === cat ? 'bg-blue-600 shadow-lg shadow-blue-500/20 text-white' : 'bg-[#0f1535]/50 text-neutral-400 hover:bg-[#0f1535]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* List Modul Interaktif */}
      {/* // Ubah bagian return untuk List Modul dengan styling Glassmorphism */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  {modules.filter(m => m.category === activeCategory).map((mod, index, array) => {
    const isPreviousCompleted = index === 0 || isFinished(array[index - 1]);
    const isLocked = !isPreviousCompleted;
    const isNext = !isFinished(mod) && isPreviousCompleted;

    return (
      <div 
        key={mod.id} 
        onClick={() => !isLocked && navigate(`/module/${mod.id}`)}
        // GLASSMORPHISM CLASSES: bg-white/5 backdrop-blur-lg border border-white/10
        className={`group p-6 rounded-[2rem] border transition-all duration-300 relative overflow-hidden 
          bg-white/5 backdrop-blur-md border border-white/10 
          hover:bg-white/10 hover:border-white/20 shadow-2xl
          ${isLocked ? 'opacity-40 grayscale cursor-not-allowed' : 'cursor-pointer hover:-translate-y-1'}
        `}
      >
        {/* Glow Effect (Opsional, untuk kesan mewah) */}
        {!isLocked && (
           <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent pointer-events-none" />
        )}

        {isNext && (
          <span className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm text-[8px] font-bold px-3 py-1 rounded-full animate-pulse uppercase tracking-widest text-white border border-white/20">
            Next Task
          </span>
        )}

        <div>
          <h4 className={`font-semibold text-lg mb-1 transition-colors duration-300 ${
            isFinished(mod) ? 'text-emerald-300' : isLocked ? 'text-neutral-500' : 'text-white'
          }`}>
            {isLocked ? "🔒 " : ""}{mod.title}
          </h4>
          <p className="text-sm text-neutral-400 line-clamp-1">
            {isLocked ? "Selesaikan modul sebelumnya" : mod.desc}
          </p>
        </div>
      </div>
    );
  })}
</div>
    </div>
  );
};