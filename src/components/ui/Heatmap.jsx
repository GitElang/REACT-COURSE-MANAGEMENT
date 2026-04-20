import React from 'react';

export const Heatmap = ({ completedDates }) => {
  // 1. Generate array 28 hari terakhir, dihitung mundur dari hari ini (indeks 27)
  const today = new Date();
  const daysArray = Array.from({ length: 28 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (27 - i));
    return d.toISOString().split('T')[0];
  });

  // 2. Logic "Alignment": Cari tahu hari ini hari apa, dan sesuaikan grid-nya.
  // Jika hari ini Selasa, grid hari ini (indeks 27) harus berada di kolom "Selasa".
  const weekdayNames = ['M', 'S', 'S', 'R', 'K', 'J', 'S'];

  return (
    <div className="bg-[#0f1535]/80 p-8 rounded-3xl border border-white/5 shadow-2xl flex flex-col justify-center">
      <h3 className="text-sm font-bold text-neutral-400 mb-6 uppercase tracking-widest text-center">Aktivitas Belajar</h3>

      {/* Grid Container */}
      <div className="w-full h-full flex items-center justify-center">
        <div className="grid grid-cols-7 gap-2">
          {/* Header Hari (Optional tapi UX-friendly) */}
          {weekdayNames.map((day, index) => (
  // Gunakan `${day}-${index}` agar S-0, S-1, S-6 menjadi unik
  <div key={`${day}-${index}`} className="text-[10px] text-neutral-600 font-bold uppercase text-center pb-1">
    {day}
  </div>
))}
       

          {/* Grid Box: total 28 kotak (7x4) */}
          {daysArray.map((date) => {
            const isDone = completedDates.includes(date);
            const isToday = date === today.toISOString().split('T')[0];

            return (
              <div
                key={date}
                title={date} // Tooltip tanggal
                className={`w-6 h-6 rounded-md transition-all duration-300 relative aspect-square
                  ${isDone
                    ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                    : 'bg-white/5'
                  }
                  ${isToday ? 'ring-2 ring-emerald-300/60' : ''}
                `}
              />
            );
          })}
        </div>
      </div>
      <div className="flex justify-between mt-4 text-[10px] text-neutral-600 font-medium">
        <span>28 Hari Lalu</span>
        <span>Hari Ini</span>
      </div>
    </div>
  );
};