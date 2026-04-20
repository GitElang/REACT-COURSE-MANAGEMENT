// src/components/dashboard/CommandCenter.jsx
export const CommandCenter = ({ modules }) => {
  const next = modules.find(m => m.status === 'in-progress') || modules.find(m => m.status === 'locked');
  const dailyGoal = 2; // Target 2 modul sehari
  const completedToday = 0; // Bisa di-hook dengan localstorage nanti

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Kartu Utama: Fokus Sekarang */}
      <div className="md:col-span-2 bg-[#0f1535]/80 p-8 rounded-3xl border border-white/10 flex flex-col justify-between">
        <div>
          <h2 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-2">Deep Work Session</h2>
          <h1 className="text-4xl font-bold mb-4">{next?.title || "Semua Selesai!"}</h1>
          <p className="text-neutral-400 max-w-md">{next?.desc}</p>
        </div>
        <button className="mt-6 w-full py-4 bg-blue-600 rounded-2xl font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20">
          Start Learning Session
        </button>
      </div>

      {/* Kartu Daily Goal */}
      <div className="bg-[#0f1535]/80 p-8 rounded-3xl border border-white/10 flex flex-col justify-center items-center text-center">
        <p className="text-neutral-400 mb-2">Daily Goal</p>
        <div className="text-5xl font-black mb-2">{completedToday} / {dailyGoal}</div>
        <p className="text-sm text-neutral-500">Modul diselesaikan hari ini</p>
        <div className="w-full bg-white/10 h-2 rounded-full mt-6">
          <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${(completedToday/dailyGoal)*100}%` }}></div>
        </div>
      </div>
    </div>
  );
};