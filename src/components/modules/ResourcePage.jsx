import { useState } from 'react';

export const ResourcePage = ({ modules }) => {
  // Mendapatkan daftar kategori unik dari data modules
  const categories = ["All", ...new Set(modules.map(m => m.category))];
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter data berdasarkan kategori yang dipilih
  const filteredModules = activeCategory === "All" 
    ? modules 
    : modules.filter(m => m.category === activeCategory);

  return (
    <div className="max-w-5xl mx-auto py-10 animate-in fade-in duration-500">
      {/* <h2 className="text-4xl font-black mb-8">Resource Library</h2> */}
      
      {/* Tombol Filter */}
      <div className="flex gap-2 mb-10 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${
              activeCategory === cat 
                ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20" 
                : "bg-[#0f1535] border-white/10 text-neutral-400 hover:border-white/30"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* List Modul */}
      <div className="grid gap-6">
        {filteredModules.map(m => (
          <div key={m.id} className="bg-[#0f1535]/50 border border-white/5 p-6 rounded-3xl hover:border-white/10 transition-all">
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-lg font-bold">{m.title}</h4>
              <span className="text-[10px] uppercase tracking-widest text-blue-400 bg-blue-500/10 px-2 py-1 rounded">
                {m.category}
              </span>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-sm text-neutral-400 mb-3 font-semibold">📚 Materi Bacaan:</p>
                <ul className="space-y-2">
                  {m.articles?.map((art, i) => (
                    <li key={i}>
                      <a href={art.url} target="_blank" rel="noreferrer" className="text-sm text-blue-300 hover:text-white transition">
                        • {art.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm text-neutral-400 mb-3 font-semibold">▶️ Tutorial:</p>
                <a href={m.videoUrl} target="_blank" rel="noreferrer" className="inline-block px-4 py-2 bg-white/5 hover:bg-blue-600 rounded-xl text-sm transition">
                  Tonton Video Tutorial
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};