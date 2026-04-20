// src/components/modules/ModuleDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { QuizModal } from './QuizModal';


export const ModuleDetail = ({ modules, setModules }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const module = modules.find(m => m.id === parseInt(id)) || {};
  const [note, setNote] = useState("");
  const [showCongrat, setShowCongrat] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const isFinished = module.status === 'completed' || module.status === 'quizCompleted';
  
  const currentIndex = modules.findIndex(m => m.id === module.id);
  const nextModule = modules.find((m, index) => index === currentIndex + 1 && m.category === module.category);

  useEffect(() => {
    setNote(module.reflection || "");
  }, [module]);

  if (!module.id) return <div className="text-center py-20 text-neutral-500">Modul tidak ditemukan.</div>;

  const progress = module.tasks ? Math.round((module.tasks.filter(t => t.completed).length / module.tasks.length) * 100) : 0;

  const toggleTask = (taskId) => {
    setModules(prev => prev.map(m => {
      if (m.id === module.id) {
        const updatedTasks = m.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
        const isNowComplete = updatedTasks.every(t => t.completed);
        
        if (isNowComplete && m.status !== 'completed') {
          confetti({ particleCount: 200, spread: 100, origin: { y: 0.5 } });
          setShowCongrat(true);
        }
        return { ...m, tasks: updatedTasks, status: isNowComplete ? 'completed' : 'in-progress' };
      }
      return m;
    }));
  };

  const saveNote = () => {
    setModules(prev => prev.map(m => m.id === module.id ? { ...m, reflection: note } : m));
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 animate-in slide-in-from-bottom-10 duration-700 relative">
      
      {/* Overlay Congratulation */}
      {showCongrat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#0f1535] p-10 rounded-[2rem] border border-blue-500/50 text-center shadow-2xl max-w-sm mx-4">
            <h3 className="text-4xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Hebat!</h3>
            <p className="text-neutral-400 mb-6">Kamu telah menyelesaikan aksi modul {module.title}.</p>
            <button onClick={() => setShowCongrat(false)} className="w-full py-3 bg-blue-600 rounded-xl font-bold hover:bg-blue-500 transition">Lanjut</button>
          </div>
        </div>
      )}

      <Link to="/my-paths" className="text-blue-400 mb-6 flex items-center gap-2 hover:translate-x-[-5px] transition-transform">
        &larr; Kembali 
      </Link>

      {/* Header */}
      <div className="bg-[#0f1535]/50 border border-white/5 p-8 rounded-[2rem] mb-8 relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-blue-400 font-bold tracking-widest text-xs uppercase">{module.category || 'Core Module'}</span>
          <h2 className="text-5xl font-black mt-2 mb-4">{module.title}</h2>
          <div className="flex items-center gap-3 mt-4 text-neutral-500 text-sm font-medium">
            <span className="bg-white/5 px-4 py-1.5 rounded-full border border-white/5">⏱️ {module.duration || "15 min"}</span>
            <span className="bg-white/5 px-4 py-1.5 rounded-full border border-white/5">{module.tasks?.length} Action Items</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#0f1535]/80 backdrop-blur-md border border-white/10 rounded-[2rem] p-8">
            <h4 className="text-xl font-bold mb-6 flex items-center gap-2">🎥 Video Tutorial</h4>
            <div className="w-full aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black">
              <iframe className="w-full h-full" src={module.videoUrl} title="Tutorial Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            </div>
          </div>

          <div className="bg-[#0f1535]/80 backdrop-blur-md border border-white/10 rounded-[2rem] p-8">
            <div className="flex justify-between items-end mb-6">
              <h4 className="text-xl font-bold">Action Items</h4>
              <span className="text-2xl font-black text-blue-500">{progress}%</span>
            </div>
            <div className="w-full h-3 bg-white/5 rounded-full mb-8 overflow-hidden">
              <div className={`h-full transition-all duration-500 ${progress === 100 ? 'bg-gradient-to-r from-yellow-400 to-amber-600 animate-pulse' : 'bg-blue-600'}`} style={{ width: `${progress}%` }}></div>
            </div>
            
            {progress === 100 && module.status !== 'quizCompleted' && (
              <button 
                onClick={() => {
                  console.log("Tombol diklik, setShowQuiz(true) dijalankan");
                  setShowQuiz(true);
                }} 
                className="w-full py-4 mb-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl font-bold animate-pulse hover:scale-[1.02] transition-transform"
              >
                Mulai Mini Quiz Akhir Modul
              </button>
            )}

            <div className="space-y-3">
              {module.tasks?.map(task => (
                <div key={task.id} onClick={() => toggleTask(task.id)} className={`group p-5 rounded-2xl border transition-all cursor-pointer flex items-center gap-4 ${task.completed ? 'bg-blue-600/10 border-blue-500/30' : 'bg-[#020515]/50 border-white/5 hover:border-white/20'}`}>
                  <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center ${task.completed ? 'bg-blue-500 border-blue-500' : 'border-neutral-600'}`}>
                    {task.completed && <span className="text-white text-sm font-bold">✓</span>}
                  </div>
                  <span className={task.completed ? 'text-blue-300' : 'text-neutral-300'}>{task.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#0f1535]/80 backdrop-blur-md border border-white/10 rounded-[2rem] p-8">
            <h4 className="text-xl font-bold mb-4">Refleksi</h4>
            <textarea className="w-full h-40 bg-[#020515] border border-white/10 rounded-2xl p-5 text-white focus:border-blue-500 outline-none resize-none transition-all" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Apa insight terpentingmu hari ini?" />
            <button onClick={saveNote} className="w-full mt-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl hover:brightness-110 transition font-bold">Update Jurnal</button>
          </div>

          <div className="bg-[#0f1535]/80 backdrop-blur-md border border-white/10 rounded-[2rem] p-8">
            <h4 className="text-xl font-bold mb-4">📚 Materi Pendukung</h4>
            {module.articles?.length > 0 ? (
              <ul className="space-y-3">
                {module.articles.map((art, idx) => (
                  <li key={idx}>
                    <a href={art.url} target="_blank" rel="noreferrer" className="text-blue-300 hover:text-white transition flex items-center gap-2 text-sm">
                      🔗 {art.title}
                    </a>
                  </li>
                ))}
              </ul>
            ) : <p className="text-neutral-500 text-sm">Tidak ada materi tambahan.</p>}
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-between items-center border-t border-white/5 pt-8">
        <Link to="/my-paths" className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2">&larr; Kembali ke Jalur</Link>
        
        {nextModule && (
          <button 
            onClick={() => { navigate(`/module/${nextModule.id}`); window.scrollTo(0, 0); }} 
            disabled={!isFinished} 
            className={`px-8 py-3 rounded-xl font-bold transition-all ${isFinished ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-white/5 text-neutral-600 cursor-not-allowed'}`}
          >
            {isFinished ? `Next: ${nextModule.title} →` : 'Selesaikan Modul untuk Lanjut'}
          </button>
        )}
      </div>
      
      {showQuiz && (
        <QuizModal 
          quiz={module.quiz || [
            { id: 1, question: "Kuis Demo", options: ["A", "B"], answer: 0 }
          ]} 
          onClose={() => setShowQuiz(false)} 
          onComplete={() => {
            setShowQuiz(false);
            setModules(prev => prev.map(m => m.id === module.id ? {...m, status: 'quizCompleted'} : m));
          }}
        />
      )}
    </div>
  );
};